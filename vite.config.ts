import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import type {Connect} from 'vite';
import {defineConfig} from 'vite';

function createStaticMpaMiddleware(staticRoot: string): Connect.NextHandleFunction {
  const redirects: Record<string, string> = {
    '/new-home': '/',
    '/new-home/': '/',
    '/product/test': '/checkout/',
    '/product/test/': '/checkout/',
    '/product-category/uncategorized': '/checkout/',
    '/product-category/uncategorized/': '/checkout/',
  };

  return (req, res, next) => {
    if (!req.url || (req.method !== 'GET' && req.method !== 'HEAD')) {
      return next();
    }

    const urlObj = new URL(req.url, 'http://localhost');
    const pathname = decodeURIComponent(urlObj.pathname);

    if (
      pathname === '/' ||
      pathname === '/index.html' ||
      pathname.startsWith('/@') ||
      pathname.startsWith('/src/') ||
      pathname.startsWith('/node_modules/') ||
      pathname.startsWith('/__vite')
    ) {
      return next();
    }

    if (redirects[pathname]) {
      res.statusCode = 301;
      res.setHeader('Location', redirects[pathname]);
      return res.end();
    }
    if (pathname.startsWith('/course_language/')) {
      res.statusCode = 301;
      res.setHeader('Location', '/#programmes');
      return res.end();
    }

    if (pathname === '/404.html') {
      const notFoundPath = path.join(staticRoot, '404.html');
      if (fs.existsSync(notFoundPath)) {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        return res.end(fs.readFileSync(notFoundPath, 'utf8'));
      }
    }

    const cleanRel = pathname.replace(/^\/+|\/+$/g, '');
    const candidateIndex = path.join(staticRoot, cleanRel, 'index.html');
    if (cleanRel && fs.existsSync(candidateIndex)) {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.end(fs.readFileSync(candidateIndex, 'utf8'));
    }

    const directFile = path.join(staticRoot, cleanRel);
    if (cleanRel && fs.existsSync(directFile) && fs.statSync(directFile).isFile()) {
      return next();
    }

    const ext = path.extname(pathname).toLowerCase();
    if (!ext || ext === '.html') {
      const notFoundPath = path.join(staticRoot, '404.html');
      if (fs.existsSync(notFoundPath)) {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        return res.end(fs.readFileSync(notFoundPath, 'utf8'));
      }
    }

    return next();
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      {
        name: 'tims-static-mpa-routing',
        configureServer(server) {
          server.middlewares.use(createStaticMpaMiddleware(path.resolve(__dirname, 'public')));
        },
        configurePreviewServer(server) {
          server.middlewares.use(createStaticMpaMiddleware(path.resolve(__dirname, 'dist')));
        },
      },
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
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
