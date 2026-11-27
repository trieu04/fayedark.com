// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://fayedark.com',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  // vi là mặc định (không prefix: /flow), en có prefix (/en/flow). Thêm ngôn ngữ: sửa cả src/i18n/config.ts.
  i18n: {
    locales: ['vi', 'en'],
    defaultLocale: 'vi',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    mdx(),
    sitemap({
      i18n: { defaultLocale: 'vi', locales: { vi: 'vi-VN', en: 'en-US' } },
      filter: (page) => !page.endsWith('/404'),
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
