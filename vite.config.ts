import { existsSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({ plugins: [react(), {
 name: "prerendered-preview-routes",
 configurePreviewServer(server) {
  server.middlewares.use((req, res, next) => {
   const path = req.url?.split("?")[0].replace(/\/+$/, "");
   if (path && !path.includes(".")) {
    // Serve each prerendered route like Netlify does; anything else is the 404 page.
    if (existsSync(`dist${path}/index.html`)) req.url = `${path}/index.html`;
    else { req.url = "/404.html"; res.statusCode = 404; }
   }
   next();
  });
 }
}] });
