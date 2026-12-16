import type { ImageMetadata } from "astro";

/**
 * Galeria de fotos.
 * Para usar as fotos reais: coloque os arquivos em src/assets/galeria/ e descreva cada um abaixo.
 * - `alt`: o que a foto mostra, para quem usa leitor de tela (A11Y-02).
 * - `exemplo: true` marca a imagem como ilustrativa no site (DES-24). Remova ao trocar pela foto real.
 * Arquivos listados aqui que não existirem quebram o build, de propósito.
 */
export type FotoGaleria = { arquivo: string; alt: string; exemplo?: boolean };

export const fotos: FotoGaleria[] = Array.from({ length: 12 }, (_, i) => ({
  arquivo: `exemplo-${String(i + 1).padStart(2, "0")}.jpg`,
  alt: "Ilustração de serras em camadas, usada como exemplo até a foto real ser adicionada",
  exemplo: true,
}));

/** Quantas fotos aparecem de início e a cada "Mostrar mais" (UX-02: blocos de até 7). */
export const FOTOS_POR_BLOCO = 6;

const arquivos = import.meta.glob<{ default: ImageMetadata }>("../assets/galeria/*.{jpg,jpeg,png,webp,avif}", { eager: true });

export function carregarFotos() {
  return fotos.map((foto) => {
    const mod = arquivos[`../assets/galeria/${foto.arquivo}`];
    if (!mod) throw new Error(`Foto não encontrada em src/assets/galeria/: ${foto.arquivo}`);
    return { ...foto, imagem: mod.default };
  });
}
