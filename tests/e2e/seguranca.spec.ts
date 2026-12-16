import { expect, test } from "@playwright/test";

// SEG-27: tentativas de quebrar as proteções do site estático.
test.describe("Segurança", () => {
  test("cabeçalhos de segurança presentes (SEG-21/SEG-19)", async ({ request }) => {
    const r = await request.get("/");
    const h = r.headers();
    expect(h["content-security-policy"]).toContain("default-src 'none'");
    expect(h["content-security-policy"]).toContain("script-src 'self'");
    expect(h["content-security-policy"]).not.toContain("unsafe-inline");
    expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(h["strict-transport-security"]).toMatch(/max-age=\d{8,}/);
    expect(h["x-content-type-options"]).toBe("nosniff");
    expect(h["x-frame-options"]).toBe("DENY");
    expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(h["permissions-policy"]).toContain("camera=()");
  });

  test("compressão e cache longo nos arquivos com hash (PERF-20/PERF-21)", async ({ page, request }) => {
    await page.goto("/");
    const css = await page.locator('link[rel="stylesheet"]').first().getAttribute("href");
    const r = await request.get(css!, { headers: { "Accept-Encoding": "br" } });
    expect(r.headers()["cache-control"]).toContain("immutable");
    expect(r.headers()["content-encoding"]).toBe("br");
  });

  test("a CSP bloqueia script injetado (SEG-11)", async ({ page }) => {
    const violacoes: string[] = [];
    page.on("console", (m) => {
      if (/Content Security Policy/i.test(m.text())) violacoes.push(m.text());
    });
    await page.goto("/");
    const executou = await page.evaluate(async () => {
      (window as unknown as { pwned?: boolean }).pwned = false;
      const s = document.createElement("script");
      s.textContent = "window.pwned = true";
      document.body.append(s);
      await new Promise((r) => setTimeout(r, 100));
      return (window as unknown as { pwned?: boolean }).pwned;
    });
    expect(executou).toBe(false);
    expect(violacoes.length).toBeGreaterThan(0);
  });

  test("parâmetros na URL não são refletidos na página (XSS refletido)", async ({ page }) => {
    const carga = "<script>alert(1)</script>";
    let dialogo = false;
    page.on("dialog", (d) => {
      dialogo = true;
      void d.dismiss();
    });
    await page.goto(`/?q=${encodeURIComponent(carga)}&text=${encodeURIComponent(carga)}#${encodeURIComponent(carga)}`);
    expect(await page.content()).not.toContain(carga);
    expect(dialogo).toBe(false);
  });

  for (const caminho of ["/.env", "/.git/config", "/_headers", "/package.json", "/astro.config.mjs", "/src/content/site.ts", "/_astro/", "/../package.json", "/%2e%2e/package.json"]) {
    test(`arquivo sensível não é servido: ${caminho} (SEG-25)`, async ({ request }) => {
      const r = await request.get(caminho);
      expect(r.status()).toBe(404);
      expect(await r.text()).toContain("Página não encontrada");
    });
  }

  test("métodos de escrita são recusados", async ({ request }) => {
    for (const metodo of ["POST", "PUT", "DELETE"]) {
      const r = await request.fetch("/", { method: metodo, data: "x" });
      expect(r.status(), metodo).toBe(405);
    }
  });

  test("links externos abrem com noopener (tabnabbing)", async ({ page }) => {
    await page.goto("/");
    const semProtecao = await page
      .locator('a[target="_blank"]')
      .evaluateAll((as) => as.filter((a) => !/noopener/.test(a.getAttribute("rel") ?? "")).map((a) => a.outerHTML));
    expect(semProtecao).toEqual([]);
  });
});
