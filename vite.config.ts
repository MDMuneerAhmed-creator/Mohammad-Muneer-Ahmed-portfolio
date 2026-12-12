import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

const PORTFOLIO_ROUTES = [
  '/',
  '/work',
  '/engineering',
  '/experience',
  '/journey',
  '/notes',
  '/about',
  '/contact',
];

function getConfiguredSiteOrigin(): string | null {
  const raw = process.env.VITE_SITE_URL?.trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
    const host = url.hostname.toLowerCase();
    if (
      !host ||
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '0.0.0.0' ||
      host === '::1' ||
      host === '[::1]' ||
      host.endsWith('.local') ||
      host.startsWith('ais-dev-') ||
      host.startsWith('ais-pre-')
    ) {
      return null;
    }
    return url.origin;
  } catch {
    return null;
  }
}

export default defineConfig(() => {
  const siteOrigin = getConfiguredSiteOrigin();
  let resolvedOutDir = path.resolve(import.meta.dirname, 'dist');

  return {
    plugins: [
      react(),
      tailwindcss(),
      // Emits absolute canonical, og:url, og:image, sitemap.xml, and robots.txt only when valid VITE_SITE_URL is set.
      {
        name: 'seo-production-urls',
        apply: 'build',
        configResolved(config) {
          resolvedOutDir = path.resolve(config.root, config.build.outDir);
        },
        transformIndexHtml(html: string) {
          if (!siteOrigin) return html;
          const injected = [
            `    <link rel="canonical" href="${siteOrigin}/" />`,
            `    <meta property="og:url" content="${siteOrigin}/" />`,
          ].join('\n');
          return html
            .replaceAll('content="/og-preview.jpg"', `content="${siteOrigin}/og-preview.jpg"`)
            .replace('</head>', `${injected}\n  </head>`);
        },
        closeBundle(error?: Error): void {
          if (error || !siteOrigin) return;
          if (!fs.existsSync(resolvedOutDir)) return;

          const sitemapXml = [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
            ...PORTFOLIO_ROUTES.map((route) => `  <url><loc>${siteOrigin}${route}</loc></url>`),
            '</urlset>',
            '',
          ].join('\n');
          fs.writeFileSync(path.join(resolvedOutDir, 'sitemap.xml'), sitemapXml, 'utf8');

          const robotsTxt = [
            'User-agent: *',
            'Allow: /',
            '',
            `Sitemap: ${siteOrigin}/sitemap.xml`,
            '',
          ].join('\n');
          fs.writeFileSync(path.join(resolvedOutDir, 'robots.txt'), robotsTxt, 'utf8');
        },
      },
    ],
    build: {
      rolldownOptions: {
        output: {
          manualChunks(id: string) {
            if (!id.includes('node_modules')) return undefined;
            if (
              id.includes('/node_modules/react/') ||
              id.includes('/node_modules/react-dom/') ||
              id.includes('/node_modules/react-router-dom/') ||
              id.includes('/node_modules/react-router/')
            ) {
              return 'vendor-react';
            }
            if (id.includes('/node_modules/gsap/')) {
              return 'vendor-gsap';
            }
            if (id.includes('/node_modules/motion/') || id.includes('/node_modules/framer-motion/')) {
              return 'vendor-motion';
            }
            if (id.includes('/node_modules/lucide-react/')) {
              return 'vendor-icons';
            }
            return undefined;
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
      dedupe: ['react', 'react-dom'],
    },
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react-dom/client',
        'react-router-dom',
        'motion/react',
        'lucide-react',
        'gsap',
        'gsap/ScrollTrigger',
      ],
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
