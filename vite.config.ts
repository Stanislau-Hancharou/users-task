import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { mockUsersApi } from "./mock-server/usersApi";

export default defineConfig({
  plugins: [react(), mockUsersApi()],
  server: { port: 5173, open: true },
});
