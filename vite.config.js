import { defineConfig } from "vite";

export default defineConfig({
  // "./" deixa o build funcionando em qualquer pasta ou subdomínio
  base: "./",
  server: {
    open: true
  }
});
