// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://manywashandgo.cd',
  trailingSlash: 'always',
  integrations: [
    // Plan du site pour Google (sitemap-index.xml) : les pages techniques en sont exclues
    sitemap({ filter: (page) => !/\/(merci|404)\/?$/.test(page) }),
  ],
  // Scripts et polices en fichiers séparés (jamais en ligne) : permet une politique de sécurité (CSP) stricte
  vite: { build: { assetsInlineLimit: 0 } },
});
