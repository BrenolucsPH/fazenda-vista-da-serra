interface ImportMetaEnv {
  readonly SITE_ENV: "development" | "preview" | "production";
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
