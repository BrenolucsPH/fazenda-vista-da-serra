/**
 * Consentimento para conteúdo de terceiros que grava cookies (LGPD-03, LGPD-04).
 * Hoje a única categoria opcional é "mapas" (Google Maps). Nada carrega antes do aceite.
 * A escolha fica só no localStorage do visitante (estritamente necessário), com data e versão.
 */
export const CHAVE = "fvs-consentimento";
export const VERSAO = 1;
export const EVENTO = "fvs:consentimento";

export type Consentimento = { mapas: boolean; versao: number; registradoEm: string };

export function lerConsentimento(): Consentimento | null {
  try {
    const bruto = localStorage.getItem(CHAVE);
    if (!bruto) return null;
    const dado = JSON.parse(bruto) as Partial<Consentimento>;
    if (dado.versao !== VERSAO || typeof dado.mapas !== "boolean") return null;
    return dado as Consentimento;
  } catch {
    return null;
  }
}

export function salvarConsentimento(mapas: boolean, lembrar = true): void {
  const dado: Consentimento = { mapas, versao: VERSAO, registradoEm: new Date().toISOString() };
  if (lembrar) {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(dado));
    } catch {
      /* navegação privada: a escolha vale só para esta página */
    }
  } else {
    try {
      localStorage.removeItem(CHAVE);
    } catch {
      /* ignora */
    }
  }
  document.dispatchEvent(new CustomEvent<Consentimento>(EVENTO, { detail: dado }));
}
