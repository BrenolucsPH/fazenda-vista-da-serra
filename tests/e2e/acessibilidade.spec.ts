import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// A11Y-01..05: varredura automática WCAG 2.1 A/AA com axe-core em todas as páginas e estados abertos.
for (const rota of ["/", "/privacidade/", "/termos/", "/nao-existe/"]) {
  test(`sem violações WCAG 2.1 AA em ${rota}`, async ({ page }) => {
    await page.goto(rota);
    const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
  });
}

test("sem violações com formulário em erro, galeria ampliada e preferências abertas", async ({ page }) => {
  await page.goto("/#contato");
  await page.getByRole("button", { name: /Enviar pelo WhatsApp/ }).click();
  let r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(r.violations.map((v) => v.id)).toEqual([]);

  await page.locator("[data-grade] a.foto").first().click();
  r = await new AxeBuilder({ page }).include("[data-ampliacao]").withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(r.violations.map((v) => v.id)).toEqual([]);
  await page.keyboard.press("Escape");

  await page.getByRole("link", { name: "Preferências de cookies" }).click();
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
