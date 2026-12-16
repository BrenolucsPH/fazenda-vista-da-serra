import type { ImageMetadata } from "astro";

/**
 * Galeria de fotos.
 * Origem: publicações do Instagram oficial @vistadaserraigarape (carrosséis de 02/12/2026 e 09/12/2026),
 * uso autorizado pelo proprietário em 15/12/2026. Fotos com convidados identificáveis ficaram de fora;
 * "salao-decorado" e "mesa-posta" foram recortadas para tirar pessoas e o monograma de uma cliente.
 *
 * Para trocar ou adicionar fotos: coloque o arquivo em src/assets/galeria/ e descreva abaixo.
 * - `alt`: o que a foto mostra, para quem usa leitor de tela (A11Y-02).
 * - `foco`: que parte da foto fica na miniatura, recortada em 3:2 no build (alto, centro ou baixo).
 * - `exemplo: true` marca a imagem como ilustrativa no site (DES-24).
 * Arquivos listados aqui que não existirem quebram o build, de propósito.
 */
export type FotoGaleria = { arquivo: string; alt: string; foco?: "alto" | "centro" | "baixo"; exemplo?: boolean };

export const fotos: FotoGaleria[] = [
  { arquivo: "deck-vista-pedra-grande.jpg", alt: "Deck de madeira com guarda-corpo, de frente para a mata e a Serra da Pedra Grande", foco: "alto" },
  { arquivo: "piscina-e-casa.jpg", alt: "Piscina com deck de madeira, palmeiras e a casa ao fundo, em dia de céu azul", foco: "centro" },
  { arquivo: "cerimonia-no-gramado.jpg", alt: "Cerimônia montada no gramado, com cadeiras claras, tapete branco e arranjos de flores brancas", foco: "centro" },
  { arquivo: "piscina-a-noite.jpg", alt: "Piscina iluminada à noite, com varal de luzes sobre o deck", foco: "centro" },
  { arquivo: "salao-decorado.jpg", alt: "Salão de festas decorado com flores brancas gigantes e iluminação azul", foco: "centro" },
  { arquivo: "mesa-posta.jpg", alt: "Mesa redonda posta no salão, com toalha rendada, taças e arranjo de flores brancas e azuis", foco: "centro" },
  { arquivo: "corredor-cerimonia-serra.jpg", alt: "Corredor de cerimônia ladeado por flores brancas até o altar, com a Pedra Grande ao fundo", foco: "alto" },
  { arquivo: "serra-da-pedra-grande.jpg", alt: "Paredão de rocha da Serra da Pedra Grande acima da mata, em dia de sol", foco: "alto" },
];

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
