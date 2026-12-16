// Servidor local que imita a hospedagem (Cloudflare Pages) para homologação e testes:
// aplica public/_headers, comprime com Brotli/GZIP, serve 404.html com status 404
// e nunca lista diretórios nem arquivos ocultos. Sem dependências externas.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { join, normalize, extname, sep } from "node:path";
import { brotliCompressSync, gzipSync, constants } from "node:zlib";

const ROOT = join(process.cwd(), "dist");
const PORT = Number(process.env.PORT || 4321);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".webmanifest": "application/manifest+json",
};
const COMPRESSIBLE = new Set([".html", ".css", ".js", ".json", ".xml", ".txt", ".svg", ".webmanifest"]);

/** Lê public/_headers (já copiado para dist) no formato do Cloudflare Pages. */
async function loadHeaderRules() {
  const text = await readFile(join(ROOT, "_headers"), "utf8").catch(() => "");
  const rules = [];
  let current = null;
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    if (!/^\s/.test(line)) {
      current = { pattern: line.trim(), headers: [] };
      rules.push(current);
    } else if (current) {
      const i = line.indexOf(":");
      current.headers.push([line.slice(0, i).trim(), line.slice(i + 1).trim()]);
    }
  }
  return rules;
}

function matches(pattern, path) {
  if (pattern.endsWith("*")) return path.startsWith(pattern.slice(0, -1));
  return pattern === path;
}

const rules = await loadHeaderRules();

async function resolveFile(urlPath) {
  const clean = normalize(decodeURIComponent(urlPath)).replace(/^([/\\])+/, "");
  // Bloqueia travessia de diretório e arquivos/pastas ocultos (SEG-25).
  if (clean.split(/[/\\]/).some((part) => part.startsWith(".") || part === "..")) return null;
  const full = join(ROOT, clean);
  if (!full.startsWith(ROOT + sep) && full !== ROOT) return null;
  if (clean === "_headers") return null;
  try {
    const s = await stat(full);
    if (s.isDirectory()) {
      const idx = join(full, "index.html");
      await stat(idx);
      return { file: idx, redirect: !urlPath.endsWith("/") };
    }
    return { file: full };
  } catch {
    return null;
  }
}

createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host}`);
  const path = url.pathname;

  for (const rule of rules) {
    if (matches(rule.pattern, path)) for (const [k, v] of rule.headers) res.setHeader(k, v);
  }

  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  let status = 200;
  let found = await resolveFile(path).catch(() => null);
  if (found?.redirect) {
    res.writeHead(308, { Location: path + "/" + url.search }).end();
    return;
  }
  if (!found) {
    status = 404;
    found = { file: join(ROOT, "404.html") };
  }

  const ext = extname(found.file);
  let body = await readFile(found.file);
  res.setHeader("Content-Type", TYPES[ext] || "application/octet-stream");
  if (!res.hasHeader("Cache-Control")) res.setHeader("Cache-Control", "public, max-age=0, must-revalidate");

  const accept = String(req.headers["accept-encoding"] || "");
  if (COMPRESSIBLE.has(ext)) {
    res.setHeader("Vary", "Accept-Encoding");
    if (accept.includes("br")) {
      body = brotliCompressSync(body, { params: { [constants.BROTLI_PARAM_QUALITY]: 11 } });
      res.setHeader("Content-Encoding", "br");
    } else if (accept.includes("gzip")) {
      body = gzipSync(body);
      res.setHeader("Content-Encoding", "gzip");
    }
  }
  res.writeHead(status, { "Content-Length": body.length });
  res.end(req.method === "HEAD" ? undefined : body);
}).listen(PORT, () => {
  console.log(`Servindo dist/ em http://localhost:${PORT}`);
});
