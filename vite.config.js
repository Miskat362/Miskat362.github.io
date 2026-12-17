import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Root user site (Miskat362.github.io) serves from '/'.
  // If you ever switch to a project site, set this to '/<repo-name>/'.
  base: "/",
  plugins: [react()],
});
