import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["icon.svg"],
      manifest: {
        name: "TERTARA — Keuangan Tertata",
        short_name: "TERTARA",
        description: "Keuangan Tertata, Keputusan Lebih Baik.",
        theme_color: "#102A43",
        background_color: "#F3F6FA",
        display: "standalone",
        start_url: "/",
        icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any maskable" }]
      },
      workbox: { navigateFallback: "/index.html" }
    })
  ],
  build: { outDir: "dist" }
});