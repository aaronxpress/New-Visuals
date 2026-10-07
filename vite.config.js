import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// On localhost, run the Vercel function in api/contact.js so the form can be tested with
// `npm run dev`. Settings come from .env.local (see .env.example).
function devApi() {
  return {
    name: "dev-api",
    configureServer(server) {
      server.middlewares.use("/api/contact", async (req, res) => {
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        req.body = Buffer.concat(chunks).toString();
        res.status = (code) => {
          res.statusCode = code;
          return res;
        };
        res.json = (data) => {
          res.setHeader("content-type", "application/json");
          res.end(JSON.stringify(data));
        };
        const { default: handler } = await server.ssrLoadModule("/api/contact.js");
        await handler(req, res);
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), ""));
  return { plugins: [react(), devApi()] };
});
