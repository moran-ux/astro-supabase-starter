import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
const home = resolve('__spring_canvas__/home');
mkdirSync(home, { recursive: true });
process.env.HOME = home;
process.env.SUPABASE_DATABASE_URL = 'https://preview-project.supabase.co';
process.env.SUPABASE_ANON_KEY = 'preview-anon-key';
process.argv = [process.argv[0], 'astro', 'dev', '--port', '4321', '--host', '127.0.0.1'];
await import('../node_modules/astro/astro.js');
