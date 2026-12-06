import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Páginas que no deben aparecer en Google (llevan noindex): fuera del sitemap.
const PRIVADAS = ["/gracias/", "/privacidad/", "/terminos/", "/microerp/terminos/"];

// https://astro.build/config
export default defineConfig({
  site: "https://rysthdesign.com",
  integrations: [
    sitemap({
      filter: (page) => !PRIVADAS.some((ruta) => new URL(page).pathname === ruta),
      lastmod: new Date(),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
