import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import rehypeMermaid from 'rehype-mermaid';

export default defineConfig({
  // Para usar un dominio propio: cambia "site" y deja "base" en "/".
  site: 'https://emilioca.github.io',
  base: '/portafolio/',
  trailingSlash: 'always',
  i18n: { locales: ['es', 'en'], defaultLocale: 'es' },
  integrations: [sitemap()],
  markdown: {
    // Los bloques ```mermaid se convierten en SVG durante el build.
    syntaxHighlight: { type: 'shiki', excludeLangs: ['mermaid'] },
    processor: unified({
      smartypants: false,
      rehypePlugins: [
        [
          rehypeMermaid,
          {
            strategy: 'inline-svg',
            mermaidConfig: {
              theme: 'base',
              fontFamily: 'Arial, sans-serif',
              themeVariables: {
                primaryColor: '#eef2f6',
                primaryTextColor: '#10233a',
                primaryBorderColor: '#2a55e5',
                lineColor: '#52657b',
              },
            },
          },
        ],
      ],
    }),
  },
});
