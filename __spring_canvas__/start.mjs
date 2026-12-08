import http from "node:http";
import path from "node:path";
import { spawn } from "node:child_process";

const rows = [
  ["Astro", "https://astro.build/", "astro.svg", 128, "Astro is a fresh but familiar approach to building websites. Astro combines decades of proven performance best practices with the DX improvements of the component-oriented era."],
  ["Next", "https://nextjs.org/", "next.svg", 97, "Next.js enables you to create high-quality web applications with the power of React components."],
  ["Svelte", "https://svelte.dev/", "svelte.svg", 84, "Svelte is a UI framework that uses a compiler to let you write breathtakingly concise components that do minimal work in the browser, using languages you already know — HTML, CSS and JavaScript."],
  ["Nuxt", "https://nuxt.com/", "nuxt.svg", 63, "Nuxt is an open source framework that makes web development intuitive and powerful. Create performant and production-grade full-stack web apps and websites with confidence."],
  ["Remix", "https://remix.run/", "remix.svg", 41, "Remix is a React framework designed for server-side rendering (SSR). Is a full-stack web framework, allowing developers to build both backend and frontend within a single app."],
  ["Eleventy", "https://www.11ty.dev/", "eleventy.svg", 29, "Eleventy (11ty) is a flexible, minimalist static site generator that builds fast, content-driven websites using multiple templating languages and a zero-client-JavaScript philosophy."],
  ["Gatsby", "https://www.gatsbyjs.com/", "gatsby.svg", 17, "Gatsby.js is a React-based framework for building fast, SEO-friendly websites and applications with powerful data integration and static site generation capabilities."],
].map(([name, url, logo, likes, description], i) => ({
  id: `00000000-0000-4000-8000-00000000000${i + 1}`,
  created_at: "2025-01-15T10:00:00+00:00",
  name, url, logo, likes, description,
}));

const MOCK_PORT = 4400;
http.createServer((req, res) => {
  const u = new URL(req.url, "http://127.0.0.1");
  const send = (code, body) => {
    res.writeHead(code, { "content-type": "application/json", "access-control-allow-origin": "*" });
    res.end(JSON.stringify(body));
  };
  if (req.method === "OPTIONS") return send(204, {});
  if (!u.pathname.startsWith("/rest/v1/frameworks")) {
    return send(404, { code: "PGRST125", message: "Invalid path specified in request URL", details: null, hint: null });
  }
  if (req.method !== "GET") {
    return send(405, { code: "PGRST000", message: "Method not supported by preview mock", details: null, hint: null });
  }
  let out = rows.slice();
  const idf = u.searchParams.get("id");
  if (idf && idf.startsWith("eq.")) out = out.filter((r) => r.id === idf.slice(3));
  const order = u.searchParams.get("order");
  if (order) {
    const [f, d] = order.split(".");
    out.sort((a, b) => (a[f] > b[f] ? 1 : a[f] < b[f] ? -1 : 0) * (d === "desc" ? -1 : 1));
  }
  if ((req.headers.accept || "").includes("vnd.pgrst.object")) {
    if (out.length !== 1) return send(406, { code: "PGRST116", message: "Cannot coerce the result to a single JSON object", details: `The result contains ${out.length} rows`, hint: null });
    return send(200, out[0]);
  }
  send(200, out);
}).listen(MOCK_PORT, "127.0.0.1", () => {
  const home = path.resolve("__spring_canvas__/home");
  const child = spawn(process.execPath, ["node_modules/astro/astro.js", "dev", "--port", process.env.PORT || "4321", "--host", "127.0.0.1"], {
    stdio: "inherit",
    env: {
      ...process.env,
      HOME: home,
      XDG_CONFIG_HOME: home,
      SUPABASE_DATABASE_URL: `http://127.0.0.1:${MOCK_PORT}`,
      SUPABASE_ANON_KEY: "preview-anon-key",
    },
  });
  child.on("exit", (c) => process.exit(c ?? 0));
  for (const s of ["SIGTERM", "SIGINT"]) process.on(s, () => child.kill(s));
});
