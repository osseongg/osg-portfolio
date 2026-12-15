import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  // Change this one line if you add a custom domain: canonical, hreflang and the sitemap all use it.
  site: "https://osseongg.pages.dev",
  // Spanish at /, English at /en/
  i18n: { defaultLocale: "es", locales: ["es", "en"] },
});
