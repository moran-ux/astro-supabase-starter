import path from "node:path";
import { pathToFileURL } from "node:url";
const root = process.cwd();
process.env.HOME = path.join(root, "__spring_canvas__", "home");
process.env.SUPABASE_DATABASE_URL = "https://preview-project.supabase.co";
process.env.SUPABASE_ANON_KEY = "preview-anon-key";
process.argv = [process.argv[0], path.join(root, "node_modules/astro/astro.js"), "dev", "--port", process.env.PORT || "4321", "--host", "127.0.0.1"];
await import(pathToFileURL(path.join(root, "node_modules/astro/astro.js")).href);
