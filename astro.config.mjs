import { defineConfig } from 'astro/config';

// Pasta onde o site fica publicado. Para publicar na raiz do domínio: BASE = '/'.
// O link de revisão (Netlify) usa a raiz: SITE_BASE=/ npx astro build --outDir dist-revisao
const BASE = process.env.SITE_BASE || '/lp-4/';

// No `astro dev`, o CSS pede /fonts e /media sem o prefixo da BASE; este ajuste
// devolve o prefixo. Na versão compilada o Vite já faz isso sozinho.
const publicoNoCss = {
  name: 'publico-no-css',
  apply: 'serve',
  enforce: 'pre',
  transform(code, id) {
    if (id.split('?')[0].endsWith('.css')) return code.replace(/url\(\/(?=fonts\/|media\/)/g, `url(${BASE}`);
  },
};

export default defineConfig({
  site: 'https://www.lucianamantel.com.br',
  base: BASE,
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  server: { port: 4322 },
  vite: { plugins: [publicoNoCss] },
});
