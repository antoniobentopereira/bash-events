/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base so the built folder works under any subpath, e.g. antoniobento.me/bash/.
export default defineConfig({
  base: "./",
  plugins: [react()],
  // The 3D Studio's chunk (three.js, react-three-fiber, drei) is about 940 kB, fetched only on the Studio route.
  build: { chunkSizeWarningLimit: 1000 },
  test: {
    // Only the event state module is tested automatically (ADR 0002); screens are checked by eye.
    include: ["src/**/*.test.ts"],
    // vmThreads: the default pool fails to find the suite on Node 26 / Windows (seen in vc-map).
    pool: "vmThreads",
  },
});
