import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: "127.0.0.1",
    port: 5173,
    // The phone reaches the dev server through a temporary tunnel.
    allowedHosts: [".pinggy-free.link", ".pinggy.net"],
  },
});
