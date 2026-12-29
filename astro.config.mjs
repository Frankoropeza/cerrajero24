import { defineConfig, passthroughImageService } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://cerrajero24.mx",
  trailingSlash: "always",
  integrations: [mdx(), sitemap()],
  compressHTML: true,
  build: { inlineStylesheets: "never" },
  // COD-05: los .js salen como archivo para que la política exija script-src 'self'.
  vite: { build: { assetsInlineLimit: (file) => (file.endsWith('.js') ? false : undefined) } },
  image: { service: passthroughImageService() },
  markdown: {
    shikiConfig: {
      theme: "github-light",
    },
  },
});
