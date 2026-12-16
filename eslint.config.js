import tseslint from "typescript-eslint";
import astro from "eslint-plugin-astro";

export default [
  { ignores: ["dist/", ".astro/", "node_modules/", "test-results/", "playwright-report/"] },
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,
  {
    rules: {
      "no-restricted-properties": [
        "error",
        { property: "innerHTML", message: "Use textContent ou nós DOM (SEG-11)." },
        { property: "outerHTML", message: "Use textContent ou nós DOM (SEG-11)." },
      ],
      "no-eval": "error",
      "no-implied-eval": "error",
    },
  },
  // Nos testes, outerHTML só é lido para diagnóstico.
  { files: ["tests/**"], rules: { "no-restricted-properties": "off" } },
];
