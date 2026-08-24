import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // redirect all 404s to index.html for client-side routing
    historyApiFallback: true,
  },
});
