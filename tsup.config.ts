import { defineConfig } from "tsup";
import { copyFileSync, mkdirSync } from "fs";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["cjs", "esm"],
  dts: true,
  clean: true,
  onSuccess: async () => {
    // Copy CSS to dist
    mkdirSync("dist/styles", { recursive: true });
    copyFileSync("src/styles/globals.css", "dist/styles/globals.css");
  },
});
