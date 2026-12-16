import { describe, expect, it } from "vitest";
import {
  formatarDataBR,
  formatarTelefoneBR,
  hojeISO,
  linkWhatsApp,
  montarMensagem,
  normalizarConvidados,
  telefoneBRValido,
  validarContato,
} from "../../src/lib/contato";

const TIPOS = ["Casamento", "Festa de 15 anos", "Hospedagem"];

describe("telefone", () => {
  it("formata celular com DDI", () => expect(formatarTelefoneBR("5531994870018")).toBe("(31) 99487-0018"));
  it("formata fixo", () => expect(formatarTelefoneBR("3135551234")).toBe("(31) 3555-1234"));
  it.each(["(31) 99487-0018", "+55 31 99487 0018", " 31994870018 ", "3135551234"])("aceita %s", (t) => expect(telefoneBRValido(t)).toBe(true));
  it.each(["123", "(31) 89487-0018", "00994870018", ""])("rejeita %s", (t) => expect(telefoneBRValido(t)).toBe(false));
});

describe("datas", () => {
  it("formata dd/mm/aaaa", () => expect(formatarDataBR("2027-03-09")).toBe("09/03/2027"));
  it("rejeita data inexistente", () => expect(formatarDataBR("2027-02-30")).toBe(""));
  it("rejeita lixo", () => expect(formatarDataBR("<script>")).toBe(""));
  it("usa o fuso de São Paulo", () => {
    // 02:00 UTC de 16/12 ainda é 15/12 em São Paulo (UTC-3)
    expect(hojeISO(new Date("2026-12-16T02:00:00Z"))).toBe("2026-12-15");
  });
});

describe("convidados", () => {
  it.each([
    ["120", 120],
    [" 120 pessoas ", 120],
    ["1.200", 1200],
    ["cerca de 80", 80],
  ])("normaliza %s", (e, n) => expect(normalizarConvidados(e)).toBe(n));
  it("vazio é null", () => expect(normalizarConvidados("  ")).toBeNull());
  it("sem número é NaN", () => expect(normalizarConvidados("muitos")).toBeNaN());
});

describe("validação", () => {
  const hoje = "2026-12-15";
  it("exige tipo da lista permitida", () => {
    expect(validarContato({ tipo: "", data: "", convidados: "" }, TIPOS, hoje).tipo).toBeTruthy();
    expect(validarContato({ tipo: "Hackeado", data: "", convidados: "" }, TIPOS, hoje).tipo).toBeTruthy();
  });
  it("aceita só o tipo", () => expect(validarContato({ tipo: "Casamento", data: "", convidados: "" }, TIPOS, hoje)).toEqual({}));
  it("rejeita data passada", () => expect(validarContato({ tipo: "Casamento", data: "2026-12-14", convidados: "" }, TIPOS, hoje).data).toMatch(/a partir de hoje/));
  it("aceita hoje", () => expect(validarContato({ tipo: "Casamento", data: hoje, convidados: "" }, TIPOS, hoje).data).toBeUndefined());
  it.each(["0", "999999", "muitos"])("rejeita convidados %s", (c) => expect(validarContato({ tipo: "Casamento", data: "", convidados: c }, TIPOS, hoje).convidados).toBeTruthy());
});

describe("mensagem e link", () => {
  it("monta mensagem com dados no padrão brasileiro", () => {
    const m = montarMensagem({ tipo: "Casamento", data: "2027-05-01", convidados: "1.200 pessoas" }, "Fazenda X");
    expect(m).toBe("Olá! Vi o site da Fazenda X e gostaria de um orçamento.\nTipo: Casamento\nData aproximada: 01/05/2027\nConvidados: cerca de 1.200");
  });
  it("codifica o texto no link (sem injeção de parâmetros)", () => {
    const url = new URL(linkWhatsApp("55 (31) 99487-0018", "a&phone=000#x"));
    expect(url.origin + url.pathname).toBe("https://wa.me/5531994870018");
    expect(url.searchParams.get("text")).toBe("a&phone=000#x");
    expect(url.searchParams.get("phone")).toBeNull();
  });
});
