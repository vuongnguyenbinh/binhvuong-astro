// @ts-check
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import alpinejs from "@astrojs/alpinejs";
import react from "@astrojs/react";
import markdoc from "@astrojs/markdoc";
import keystatic from "@keystatic/astro";
import node from "@astrojs/node";

// https://astro.build/config
export default defineConfig({
  site: "https://binhvuong.vn",
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    alpinejs(),
    react(),
    markdoc(),
    keystatic(),
  ],
  output: "server",
  adapter: node({ mode: "standalone" }),
  build: {
    assets: "_assets",
  },
  vite: {
    build: {
      cssMinify: true,
    },
    server: {
      allowedHosts: ["cms.binhvuong.ai.vn"],
    },
  },
  trailingSlash: "ignore",
  server: {
    port: 3004,
    host: true,
  },
});
