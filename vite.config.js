const path = require("path");
const { defineConfig } = require("vite");
const react = require("@vitejs/plugin-react");

module.exports = defineConfig({
  plugins: [react()],
  root: path.resolve(__dirname, "frontend/react-src"),
  base: "/frontend/react/",
  build: {
    outDir: path.resolve(__dirname, "frontend/react"),
    emptyOutDir: true,
    assetsDir: "",
    cssCodeSplit: false,
    sourcemap: false,
    rollupOptions: {
      input: path.resolve(__dirname, "frontend/react-src/index.html"),
      output: {
        entryFileNames: "app.js",
        chunkFileNames: "chunk-[name].js",
        assetFileNames: (assetInfo) => {
          if ((assetInfo.name || "").endsWith(".css")) {
            return "app.css";
          }
          return "asset-[name][extname]";
        }
      }
    }
  }
});
