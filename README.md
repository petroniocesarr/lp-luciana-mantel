# Site Luciana Mantel

Boutique de Casas Luciana Mantel. Versão em revisão.

**Preview:** https://petroniocesarr.github.io/lp-luciana-mantel/

Feito em Astro, GSAP, Lenis e OGL.

- `src/components/home`, `imoveis`, `sobre`, `duvidas`, `contato`, `privacidade`: uma seção por arquivo
- `src/components/estrutura`: preloader, cabeçalho, menu, rodapé
- `src/components/comum`: seções usadas em mais de uma página
- `src/styles/global.css`, `src/scripts/main.js` (animações), `src/scripts/hero.js` (takes do hero)
- `src/data/faq.json`: perguntas da Central de dúvidas, por perfil e categoria
- `public`: imagens, vídeos, fontes e música

## Rodar e compilar

    npm ci
    npm run dev
    npm run build

A pasta de publicação vem da variável `SITE_BASE` (padrão `/lp-4/`). O preview usa `SITE_BASE=/lp-luciana-mantel/` e fica na branch `gh-pages`.

As páginas têm `noindex` por serem de revisão: remover em `src/layouts/Base.astro` e `public/robots.txt` na publicação definitiva.
