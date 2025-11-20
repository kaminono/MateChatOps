import path from "node:path";
import vue from "@vitejs/plugin-vue";
import vueJsx from "@vitejs/plugin-vue-jsx";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  base: "/H5-starter",
  server: {
    host: true,
    port: 5173
  },
  plugins: [
    vue(),
    vueJsx(),
  ],
  resolve: {
    alias: {
      "@view": path.resolve(__dirname, "./src/view"),
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
