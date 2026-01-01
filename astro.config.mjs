// @ts-check
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import alpinejs from "@astrojs/alpinejs";

// https://astro.build/config
export default defineConfig({
  site: "https://binhvuong.vn",
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    alpinejs(),
  ],
  output: "static",
  build: {
    assets: "_assets",
  },
  vite: {
    build: {
      cssMinify: true,
    },
  },
  trailingSlash: "always",
});
