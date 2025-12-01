import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Todo lo que empiece por /api se redirige al backend de Render
      "/api": {
        target: "https://tests-8vmn.onrender.com",
        changeOrigin: true,
        secure: true,
      },
    },
  },
});
