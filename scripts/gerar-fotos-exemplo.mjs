// Gera imagens ILUSTRATIVAS (paisagens de serra desenhadas por código) para ocupar a galeria
// enquanto as fotos reais da fazenda não são adicionadas. Obra própria, sem licença de terceiros (IP-01).
// Uso: npm run placeholders
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";

const OUT = join(process.cwd(), "src", "assets", "galeria");
const HERO = join(process.cwd(), "src", "assets");

const PALETAS = [
  { ceu: "#C9D3D6", sol: "#E9E4D4", camadas: ["#9FB0AE", "#7E918C", "#5C7068", "#3B4F44", "#23362B"] },
  { ceu: "#E3D5BD", sol: "#F1E7D2", camadas: ["#B8A88E", "#8F8A73", "#66705C", "#45533F", "#2A3A2D"] },
  { ceu: "#D7DDD8", sol: "#EEF1EC", camadas: ["#B5C0B6", "#93A294", "#708272", "#4E6151", "#2F4033"] },
  { ceu: "#D9C7A8", sol: "#EFE0C2", camadas: ["#A99476", "#85785F", "#5F6250", "#3F4A3A", "#26332A"] },
];

function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32);
}

function serra(w, h, base, amp, rand) {
  const pts = [];
  const passos = 24;
  let y = base;
  for (let i = 0; i <= passos; i++) {
    y += (rand() - 0.5) * amp;
    y = Math.max(base - amp * 1.6, Math.min(base + amp * 0.8, y));
    pts.push([(w / passos) * i, y]);
  }
  let d = `M0 ${h} L0 ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const cx = (x0 + x1) / 2;
    d += ` Q${x0.toFixed(1)} ${y0.toFixed(1)} ${cx.toFixed(1)} ${((y0 + y1) / 2).toFixed(1)}`;
  }
  d += ` L${w} ${pts.at(-1)[1].toFixed(1)} L${w} ${h} Z`;
  return d;
}

function svg(w, h, seed) {
  const rand = rng(seed * 7919);
  const p = PALETAS[seed % PALETAS.length];
  const solX = w * (0.2 + rand() * 0.6);
  const solY = h * (0.22 + rand() * 0.15);
  const camadas = p.camadas
    .map((cor, i) => {
      const base = h * (0.42 + i * 0.12);
      return `<path d="${serra(w, h, base, h * (0.09 - i * 0.012), rand)}" fill="${cor}"/>`;
    })
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<rect width="${w}" height="${h}" fill="${p.ceu}"/>
<circle cx="${solX}" cy="${solY}" r="${h * 0.07}" fill="${p.sol}"/>
${camadas}
</svg>`;
}

async function gerar(arquivo, w, h, seed) {
  await sharp(Buffer.from(svg(w, h, seed))).jpeg({ quality: 82, mozjpeg: true }).toFile(arquivo);
}

await mkdir(OUT, { recursive: true });
for (let i = 1; i <= 12; i++) {
  await gerar(join(OUT, `exemplo-${String(i).padStart(2, "0")}.jpg`), 1800, 1200, i);
}
await gerar(join(HERO, "hero-exemplo.jpg"), 2000, 1500, 3);
await gerar(join(HERO, "sobre-exemplo.jpg"), 1200, 1500, 6);
await gerar(join(process.cwd(), "public", "og-image.jpg"), 1200, 630, 2);
console.log("Imagens ilustrativas geradas.");
