import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({

  plugins: [
    react()
  ],

  base: "/msar-platform/",

  build: {

    outDir: "dist",

    assetsDir: "assets",

    sourcemap: false,

    target: "es2020",

    chunkSizeWarningLimit: 900

  }

});
