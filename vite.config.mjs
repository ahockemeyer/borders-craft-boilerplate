import path from "path";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import liveReload from "vite-plugin-live-reload";

const port = 5173;
const origin = `${process.env.DDEV_PRIMARY_URL}:${port}`;

// https://vitejs.dev/config/
export default defineConfig(({ command }) => {
  return {
    base: command === "serve" ? "/" : "/dist/",
    publicDir: false, // use relative URLs via '~/' in /src
    resolve: {
      alias: { "~": path.resolve(__dirname, "src") },
    },
    css: {
      devSourcemap: true,
    },
    plugins: [
      // https://github.com/tailwindlabs/tailwindcss
      tailwindcss(),

      // https://github.com/arnoson/vite-plugin-live-reload
      liveReload("templates/**/*.twig", { root: process.cwd() }),
    ],
    build: {
      manifest: true,
      outDir: path.resolve(__dirname, "public/dist/"),
      rollupOptions: {
        input: { app: path.resolve(__dirname, "src/js/app.js") },
      },
    },
    server: {
      host: "0.0.0.0",
      allowedHosts: ["0.0.0.0", "localhost", ".local", ".site"],
      cors: { origin: /(\.local|\.site|localhost)/ },
      fs: { strict: false },
      headers: { "Access-Control-Allow-Private-Network": "true" },
      origin,
      port,
      strictPort: true,
    },
  };
});
