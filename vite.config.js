import { defineConfig } from "vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
    root: ".",

    resolve: {
        alias: {
            "@": fileURLToPath(new URL(".", import.meta.url)),
            "@components": fileURLToPath(
                new URL("./components", import.meta.url)
            ),
            "@assets": fileURLToPath(
                new URL("./assets", import.meta.url)
            )
        }
    },

    server: {
        host: "localhost",
        port: 5173,
        strictPort: true,
        open: true
    },

    preview: {
        host: "localhost",
        port: 4173,
        strictPort: true
    },

    build: {
        outDir: "dist",
        emptyOutDir: true,
        sourcemap: false,
        minify: "esbuild",
        cssMinify: true,
        assetsInlineLimit: 4096
    }
});