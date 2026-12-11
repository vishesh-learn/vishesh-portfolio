import { defineConfig } from "vite";
import solid from "vite-plugin-solid";

// base "./" keeps asset URLs relative, so the build works on both
// username.github.io and username.github.io/repo-name.
export default defineConfig({
  base: "./",
  plugins: [solid()],
});
