import { defineConfig } from 'astro/config';
import { deployment } from './src/lib/paths.mjs';

// Pages supplies its actual URL at build time. Forking to USERNAME.github.io
// then automatically switches from /repo/ to / without a manual config edit.
const { site, base } = deployment(process.env.PAGES_URL || process.env.SITE_URL || 'http://localhost:4321/');
export default defineConfig({ site, base, trailingSlash: 'always' });
