// @ts-check
import { defineConfig } from "astro/config";

/**
 * Validação das variáveis de ambiente na inicialização (SEG-15).
 * SITE_URL é obrigatória no build e precisa ser https (exceto localhost, usado nos testes).
 */
const isBuild = process.argv.includes("build");
const rawSite = process.env.SITE_URL?.trim();
const siteEnv = process.env.SITE_ENV?.trim() || "development";

if (!["development", "preview", "production"].includes(siteEnv)) {
  throw new Error(`SITE_ENV inválido: "${siteEnv}". Use development, preview ou production.`);
}
if (isBuild && !rawSite) {
  throw new Error("SITE_URL não definida. Copie .env.example para .env ou defina a variável no painel da hospedagem.");
}

const site = rawSite || "http://localhost:4321";
const parsed = new URL(site);
const isLocal = ["localhost", "127.0.0.1"].includes(parsed.hostname);
if (parsed.protocol !== "https:" && !isLocal) {
  throw new Error(`SITE_URL precisa usar https: ${site}`);
}
// MEDICAO_LOCAL=1 permite medir (Lighthouse) o build de produção em localhost. Nunca use no deploy.
if (siteEnv === "production" && isLocal && process.env.MEDICAO_LOCAL !== "1") {
  throw new Error("SITE_ENV=production não pode apontar para localhost.");
}

export default defineConfig({
  site,
  output: "static",
  trailingSlash: "always",
  build: {
    format: "directory",
    // CSS sempre em arquivo externo: permite CSP sem 'unsafe-inline' (SEG-11/SEG-21).
    inlineStylesheets: "never",
  },
  image: {
    // Sem estilos injetados em atributos style="" (CSP estrita).
    responsiveStyles: false,
  },
  devToolbar: { enabled: false },
  vite: {
    define: {
      "import.meta.env.SITE_ENV": JSON.stringify(siteEnv),
    },
    build: {
      // Scripts nunca são embutidos no HTML (CSP script-src 'self').
      assetsInlineLimit: 0,
      sourcemap: false, // SEG-25: sem source maps em produção
    },
  },
});
