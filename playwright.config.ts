import { defineConfig, devices } from "@playwright/test";

// Roda contra o build estático servido por scripts/serve.mjs (mesmos cabeçalhos da hospedagem).
// Antes: npm run build:teste
// Para testar o site publicado (só os testes de segurança fazem sentido lá):
//   BASE_URL=https://seu-dominio npx playwright test seguranca
const baseURL = process.env["BASE_URL"] ?? "http://localhost:4321";
const local = !process.env["BASE_URL"];

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  retries: 0,
  reporter: [["list"]],
  use: { baseURL, trace: "retain-on-failure" },
  ...(local && {
    webServer: {
      command: "node scripts/serve.mjs",
      url: "http://localhost:4321",
      reuseExistingServer: true,
    },
  }),
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel: "chrome" } },
    { name: "celular", use: { ...devices["Pixel 7"], channel: "chrome" } },
  ],
});
