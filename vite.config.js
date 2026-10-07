import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// On localhost, run the Vercel functions in api/ (contact form, Google reviews) so they can be
// tested with `npm run dev`. Settings come from .env.local (see .env.example).
const API_FUNCTIONS = ["contact", "reviews"];

function devApi() {
  return {
    name: "dev-api",
    configureServer(server) {
      server.middlewares.use("/api", async (req, res, next) => {
        const [path, search = ""] = req.url.split("?");
        const name = path.replace(/^\/|\/$/g, "");
        if (!API_FUNCTIONS.includes(name)) return next();
        req.query = Object.fromEntries(new URLSearchParams(search));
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
        const { default: handler } = await server.ssrLoadModule(`/api/${name}.js`);
        await handler(req, res);
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), ""));
  return { plugins: [react(), devApi()] };
});
