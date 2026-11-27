// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// PREVIEW_OUT: genera una copia con enlaces relativos para la vista previa privada (no afecta el sitio real).
const preview = process.env.PREVIEW_OUT;

export default defineConfig({
  ...(preview && { outDir: preview }),
  site: 'https://leoafa.com.ar',
  trailingSlash: 'never',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always', format: preview ? 'file' : 'directory' }
});
