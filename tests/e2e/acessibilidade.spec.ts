import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

/** Espera as animações de entrada (com duração finita) terminarem: o WCAG avalia o conteúdo em repouso. */
async function esperarAnimacoes(page: Page) {
  await page.evaluate(async () => {
    const finitas = document
      .getAnimations()
      .filter((a) => a.timeline === document.timeline && a.effect?.getTiming().iterations !== Infinity);
    await Promise.all(finitas.map((a) => a.finished.catch(() => undefined)));
  });
}

// A11Y-01..05: varredura automática WCAG 2.1 A/AA com axe-core em todas as páginas e estados abertos.
for (const rota of ["/", "/privacidade/", "/termos/", "/nao-existe/"]) {
  test(`sem violações WCAG 2.1 AA em ${rota}`, async ({ page }) => {
    await page.goto(rota);
    await esperarAnimacoes(page);
    const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
  });
}

test("sem violações com formulário em erro, galeria ampliada e preferências abertas", async ({ page }) => {
  await page.goto("/#contato");
  await page.getByRole("button", { name: /Enviar pelo WhatsApp/ }).click();
  await esperarAnimacoes(page);
  let r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(r.violations.map((v) => v.id)).toEqual([]);

  await page.locator("[data-grade] a.foto").first().click();
  await esperarAnimacoes(page);
  r = await new AxeBuilder({ page }).include("[data-ampliacao]").withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(r.violations.map((v) => v.id)).toEqual([]);
  await page.keyboard.press("Escape");

  await page.getByRole("link", { name: "Preferências de cookies" }).click();
  await esperarAnimacoes(page);
  r = await new AxeBuilder({ page }).include("[data-preferencias]").withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(r.violations.map((v) => v.id)).toEqual([]);
});

test("alvos de toque de pelo menos 44x44 px nos controles (UX-05)", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  const pequenos = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>("main a, main button, header a, header summary, footer a, .barra-polegar a")]
      .filter((el) => el.offsetParent !== null)
      .map((el) => ({ el: el.textContent?.trim().slice(0, 30), r: el.getBoundingClientRect() }))
      .filter(({ r }) => r.height < 44 || r.width < 44)
      .map(({ el, r }) => `${el} ${Math.round(r.width)}x${Math.round(r.height)}`),
  );
  expect(pequenos).toEqual([]);
});

test("com 'reduzir movimento', nada se move e todo o conteúdo aparece na hora (A11Y-05)", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const estado = await page.evaluate(() => {
    const animadas = document.getAnimations().filter((a) => a.playState === "running" && a.effect?.getTiming().iterations !== Infinity);
    const transparentes = [...document.querySelectorAll<HTMLElement>(".entrada, .assentar, .revela, .revela-foto, .abrir-entrada")].filter(
      (el) => getComputedStyle(el).opacity !== "1",
    );
    return { animadas: animadas.length, transparentes: transparentes.length, total: document.querySelectorAll(".revela").length };
  });
  expect(estado.total).toBeGreaterThan(3);
  expect(estado.transparentes).toBe(0);
  expect(estado.animadas).toBe(0);
});
