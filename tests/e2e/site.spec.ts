import { expect, test } from "@playwright/test";

test.describe("Página inicial", () => {
  test("SEO básico: título, descrição, um único H1, idioma e canonical", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Fazenda Vista da Serra/);
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /Igarapé/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "http://localhost:4321/");
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
  });

  test("todo link interno de âncora aponta para uma seção que existe", async ({ page }) => {
    await page.goto("/");
    const hrefs = await page.locator('a[href^="/#"], a[href^="#"]').evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
    expect(hrefs.length).toBeGreaterThan(4);
    for (const href of new Set(hrefs)) {
      const id = href.split("#")[1]!;
      await expect(page.locator(`[id="${id}"]`), `âncora ${href}`).toHaveCount(1);
    }
  });

  test("link pular para o conteúdo é o primeiro foco e leva ao main", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium");
    await page.goto("/");
    await page.keyboard.press("Tab");
    const pular = page.getByRole("link", { name: "Pular para o conteúdo" });
    await expect(pular).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#conteudo$/);
  });

  for (const largura of [360, 768, 1280]) {
    test(`sem rolagem horizontal em ${largura}px`, async ({ page }) => {
      await page.setViewportSize({ width: largura, height: 800 });
      for (const rota of ["/", "/privacidade/", "/termos/", "/pagina-inexistente/"]) {
        await page.goto(rota);
        const sobra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(sobra, rota).toBeLessThanOrEqual(0);
      }
    });
  }
});

test.describe("Galeria", () => {
  test("fotos extras só são baixadas quando pedidas (carregamento sob demanda)", async ({ page }) => {
    const imagens: string[] = [];
    page.on("request", (r) => {
      if (r.resourceType() === "image") imagens.push(r.url());
    });
    await page.goto("/");
    const grade = page.locator("[data-grade]");
    await grade.scrollIntoViewIfNeeded();
    await expect(grade.locator("li")).toHaveCount(6);
    // As fotos extras ficam num <template>: não existem no DOM e não são baixadas.
    await expect(page.locator("template[data-bloco]")).toHaveCount(1);
    await page.waitForLoadState("networkidle");
    const antes = imagens.length;

    await page.getByRole("button", { name: "Mostrar mais fotos" }).click();
    await expect(grade.locator("li")).toHaveCount(8);
    await expect(page.locator("[data-contagem]")).toHaveText("Mostrando 8 de 8 fotos");
    await expect(page.getByRole("button", { name: "Mostrar mais fotos" })).toBeHidden();
    await expect(grade.locator("li").nth(6).locator("a")).toBeFocused();
    await expect.poll(() => imagens.length).toBeGreaterThan(antes);
    await expect(grade.locator("li").nth(6).locator("a.foto")).toHaveClass(/carregada/);
  });

  test("ampliação abre, navega pelo teclado e devolve o foco", async ({ page }) => {
    await page.goto("/#fotos");
    const primeira = page.locator("[data-grade] a.foto").first();
    await primeira.click();
    const dialogo = page.locator("[data-ampliacao]");
    await expect(dialogo).toBeVisible();
    await expect(dialogo.locator("[data-posicao]")).toHaveText("Foto 1 de 6");
    await page.keyboard.press("ArrowRight");
    await expect(dialogo.locator("[data-posicao]")).toHaveText("Foto 2 de 6");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowLeft");
    await expect(dialogo.locator("[data-posicao]")).toHaveText("Foto 6 de 6");
    await expect(dialogo.locator("[data-moldura]")).toHaveClass(/carregada/);
    await page.keyboard.press("Escape");
    await expect(dialogo).toBeHidden();
    await expect(primeira).toBeFocused();
  });

  test("foto que falha mostra estado de erro em vez de quebrar", async ({ page }) => {
    await page.route(/deck-vista-pedra-grande\./, (r) => r.abort());
    await page.goto("/#fotos");
    const foto = page.locator("[data-grade] a.foto").first();
    await expect(foto).toHaveClass(/com-falha/);
    await expect(foto.getByText("Não foi possível carregar esta foto.")).toBeVisible();
  });
});

test.describe("Pedido de orçamento", () => {
  test("envio vazio mostra erro e coloca o foco no primeiro campo inválido", async ({ page }) => {
    await page.goto("/#contato");
    await page.getByRole("button", { name: /Enviar pelo WhatsApp/ }).click();
    await expect(page.locator("#erro-tipo")).toHaveText("Escolha o tipo de celebração.");
    await expect(page.getByRole("radio", { name: "Casamento" })).toBeFocused();
    await expect(page.getByRole("radio", { name: "Casamento" })).toHaveAttribute("aria-invalid", "true");
  });

  test("data passada e convidados inválidos são recusados com instrução clara", async ({ page }) => {
    await page.goto("/#contato");
    await page.getByRole("radio", { name: "Casamento" }).check();
    // O seletor de data nativo emulado no perfil de celular do Playwright não é confiável; o valor entra como evento de entrada.
    await page.locator("#campo-data").evaluate((el: HTMLInputElement) => {
      el.value = "2020-01-10";
      el.dispatchEvent(new Event("input", { bubbles: true }));
    });
    await page.getByLabel(/Convidados/).fill("muitos");
    await page.getByRole("button", { name: /Enviar pelo WhatsApp/ }).click();
    await expect(page.locator("#erro-data")).toHaveText("Escolha uma data a partir de hoje.");
    await expect(page.locator("#erro-convidados")).toContainText("por exemplo 120");
    await expect.poll(() => page.evaluate(() => document.activeElement?.id)).toBe("campo-data");
  });

  test("dados válidos abrem o WhatsApp com a mensagem formatada e mostram confirmação", async ({ page, context }) => {
    await context.route(/wa\.me|whatsapp\.com/, (r) => r.fulfill({ status: 200, body: "ok" }));
    await page.goto("/#contato");
    await page.getByRole("radio", { name: "Festa de 15 anos" }).check();
    await page.getByLabel(/Data aproximada/).fill("2030-03-09");
    await page.getByLabel(/Convidados/).fill(" 1.200 pessoas ");
    await expect(page.locator("[data-previa]")).toContainText("Data aproximada: 09/03/2030");
    await expect(page.locator("[data-previa]")).toContainText("Convidados: cerca de 1.200");

    const [popup] = await Promise.all([context.waitForEvent("page"), page.getByRole("button", { name: /Enviar pelo WhatsApp/ }).click()]);
    const url = new URL(popup.url());
    expect(url.hostname).toBe("wa.me");
    expect(url.pathname).toBe("/5531994870018");
    expect(url.searchParams.get("text")).toContain("Tipo: Festa de 15 anos");
    await expect(page.locator("[data-sucesso]")).toContainText("Pronto! Abrimos o WhatsApp");
  });

  test("tipo fora da lista é recusado mesmo se alguém alterar o HTML", async ({ page }) => {
    await page.goto("/#contato");
    await page.evaluate(() => {
      const r = document.querySelector<HTMLInputElement>('input[name="tipo"]')!;
      r.value = "<img src=x onerror=alert(1)>";
      r.checked = true;
    });
    await page.getByRole("button", { name: /Enviar pelo WhatsApp/ }).click();
    await expect(page.locator("#erro-tipo")).toHaveText("Escolha o tipo de celebração.");
  });
});

test.describe("Privacidade (LGPD-04)", () => {
  test("nenhuma requisição a terceiros antes do consentimento", async ({ page }) => {
    const externas: string[] = [];
    page.on("request", (r) => {
      if (!r.url().startsWith("http://localhost:4321")) externas.push(r.url());
    });
    await page.goto("/");
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForLoadState("networkidle");
    expect(externas).toEqual([]);
    expect(await page.context().cookies()).toEqual([]);
  });

  test("mapa só carrega após aceite e some ao recusar nas preferências", async ({ page }) => {
    await page.route(/google\.com/, (r) => r.fulfill({ status: 200, contentType: "text/html", body: "<p>mapa</p>" }));
    await page.goto("/#contato");
    await expect(page.locator("[data-mapa] iframe")).toHaveCount(0);
    await page.getByRole("button", { name: "Carregar mapa aqui" }).click();
    await expect(page.locator("[data-mapa] iframe")).toHaveAttribute("src", /google\.com\/maps/);

    await page.getByRole("link", { name: "Preferências de cookies" }).click();
    const dialogo = page.getByRole("dialog", { name: "Preferências de cookies" });
    await expect(dialogo).toBeVisible();
    await expect(dialogo.getByRole("button", { name: "Recusar mapa do Google" })).toBeVisible();
    await expect(dialogo.getByRole("button", { name: "Permitir mapa do Google" })).toBeVisible();
    await dialogo.getByRole("button", { name: "Recusar mapa do Google" }).click();
    await expect(page.locator("[data-mapa] iframe")).toHaveCount(0);
    expect(await page.evaluate(() => localStorage.getItem("fvs-consentimento"))).toContain('"mapas":false');
  });

  test("escolha lembrada carrega o mapa na próxima visita", async ({ page }) => {
    await page.route(/google\.com/, (r) => r.fulfill({ status: 200, contentType: "text/html", body: "<p>mapa</p>" }));
    await page.goto("/#contato");
    await page.getByLabel("Lembrar minha escolha neste navegador").check();
    await page.getByRole("button", { name: "Carregar mapa aqui" }).click();
    await page.reload();
    await expect(page.locator("[data-mapa] iframe")).toHaveCount(1);
  });
});

test.describe("Página 404", () => {
  test("responde com status 404 de verdade e oferece caminhos", async ({ page }) => {
    const resp = await page.goto("/nao-existe/");
    expect(resp?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Página não encontrada");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await page.getByRole("link", { name: "Página inicial", exact: true }).click();
    await expect(page).toHaveURL("http://localhost:4321/");
  });
});
