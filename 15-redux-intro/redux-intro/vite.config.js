import react from "@vitejs/plugin-react";
import { defineConfig, transformWithOxc } from "vite";

const allowJxsInJs = () => ({
  name: "allow-jsx-in-js",
  enforce: "pre",
  async transform(code, id) {
    // Target .js files outside of node_modules (e.g., your src/ folder)
    if (!id.includes("node_modules") && id.endsWith(".js")) {
      return await transformWithOxc(code, id, { lang: "jsx" });
    }
    return null;
  },
});

export default defineConfig({
  plugins: [allowJxsInJs(), react()],
});
