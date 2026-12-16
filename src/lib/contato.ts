/**
 * Funções puras do contato. Sem acesso a DOM: testadas em tests/unit/contato.test.ts.
 * UX-07/UX-08 (aceitar formatos variados e normalizar) e EXT-06 (padrões brasileiros).
 */

export const LIMITE_CONVIDADOS = 2000;
export const FUSO = "America/Sao_Paulo";

/** "5531994870018" -> "(31) 99487-0018" */
export function formatarTelefoneBR(digitos: string): string {
  const d = digitos.replace(/\D/g, "").replace(/^55(?=\d{10,11}$)/, "");
  if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return digitos;
}

/** Valida telefone brasileiro (fixo ou celular), aceitando máscara, espaços e +55. */
export function telefoneBRValido(entrada: string): boolean {
  const d = entrada.replace(/\D/g, "").replace(/^55(?=\d{10,11}$)/, "");
  if (d.length === 11) return /^[1-9]{2}9\d{8}$/.test(d);
  if (d.length === 10) return /^[1-9]{2}[2-5]\d{7}$/.test(d);
  return false;
}

/** Data de hoje no fuso de São Paulo, como "aaaa-mm-dd". */
export function hojeISO(agora: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: FUSO, year: "numeric", month: "2-digit", day: "2-digit" }).format(agora);
}

/** "2027-03-20" -> "20/03/2027". Retorna "" se a entrada não for uma data válida. */
export function formatarDataBR(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return "";
  const [, a, mes, d] = m;
  const data = new Date(Date.UTC(Number(a), Number(mes) - 1, Number(d)));
  if (data.getUTCMonth() !== Number(mes) - 1 || data.getUTCDate() !== Number(d)) return "";
  return `${d}/${mes}/${a}`;
}

/**
 * Aceita "120", " 120 pessoas", "1.200", "cerca de 80" e devolve o número.
 * Retorna null se vazio e NaN se não houver número utilizável.
 */
export function normalizarConvidados(entrada: string): number | null {
  const limpo = entrada.trim();
  if (!limpo) return null;
  const digitos = limpo.replace(/(\d)\.(\d{3})/g, "$1$2").match(/\d+/);
  if (!digitos) return Number.NaN;
  return Number(digitos[0]);
}

export type DadosContato = { tipo: string; data: string; convidados: string };
export type ErrosContato = Partial<Record<keyof DadosContato, string>>;

export function validarContato(dados: DadosContato, tiposPermitidos: readonly string[], hoje: string = hojeISO()): ErrosContato {
  const erros: ErrosContato = {};
  if (!tiposPermitidos.includes(dados.tipo)) {
    erros.tipo = "Escolha o tipo de celebração.";
  }
  if (dados.data) {
    if (!formatarDataBR(dados.data)) erros.data = "Use uma data válida, no formato dd/mm/aaaa.";
    else if (dados.data < hoje) erros.data = "Escolha uma data a partir de hoje.";
  }
  const n = normalizarConvidados(dados.convidados);
  if (n !== null && (Number.isNaN(n) || n < 1 || n > LIMITE_CONVIDADOS)) {
    erros.convidados = `Informe um número entre 1 e ${LIMITE_CONVIDADOS.toLocaleString("pt-BR")}, por exemplo 120.`;
  }
  return erros;
}

/** Monta a mensagem que o visitante enviará pelo WhatsApp. */
export function montarMensagem(dados: DadosContato, nomeLocal: string): string {
  const partes = [`Olá! Vi o site da ${nomeLocal} e gostaria de um orçamento.`];
  if (dados.tipo) partes.push(`Tipo: ${dados.tipo}`);
  const data = formatarDataBR(dados.data);
  if (data) partes.push(`Data aproximada: ${data}`);
  const n = normalizarConvidados(dados.convidados);
  if (n !== null && !Number.isNaN(n)) partes.push(`Convidados: cerca de ${n.toLocaleString("pt-BR")}`);
  return partes.join("\n");
}

/** Link oficial de conversa do WhatsApp (wa.me), com o texto codificado. */
export function linkWhatsApp(numero: string, texto?: string): string {
  const digitos = numero.replace(/\D/g, "");
  const base = `https://wa.me/${digitos}`;
  return texto ? `${base}?text=${encodeURIComponent(texto)}` : base;
}
