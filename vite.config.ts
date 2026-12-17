import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import type {Connect} from 'vite';
import {defineConfig} from 'vite';

function createStaticMpaMiddleware(staticRoot: string): Connect.NextHandleFunction {
  const resolvedRoot = path.resolve(staticRoot);
  const redirects: Record<string, string> = {
    '/new-home': '/',
    '/new-home/': '/',
    '/product/test': '/courses-2/',
    '/product/test/': '/courses-2/',
    '/product-category/uncategorized': '/courses-2/',
    '/product-category/uncategorized/': '/courses-2/',
  };

  function isWithinRoot(candidatePath: string): boolean {
    const resolved = path.resolve(candidatePath);
    return resolved.startsWith(resolvedRoot + path.sep);
  }

  return (req, res, next) => {
    if (!req.url || (req.method !== 'GET' && req.method !== 'HEAD')) {
      return next();
    }

    if (/(?:^|[\\/])\.\.(?:[\\/]|$)|%2e%2e|%252e%252e/i.test(req.url)) {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      return res.end('Not Found');
    }

    const urlObj = new URL(req.url, 'http://localhost');
    let pathname: string;
    try {
      pathname = decodeURIComponent(urlObj.pathname);
    } catch {
      res.statusCode = 400;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      return res.end('Bad Request');
    }

    if (pathname.includes('..')) {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      return res.end('Not Found');
    }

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
      res.setHeader('Location', '/courses-2/');
      return res.end();
    }

    if (pathname === '/404.html') {
      const notFoundPath = path.resolve(resolvedRoot, '404.html');
      if (isWithinRoot(notFoundPath) && fs.existsSync(notFoundPath)) {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        return res.end(fs.readFileSync(notFoundPath, 'utf8'));
      }
    }

    const cleanRel = pathname.replace(/^\/+|\/+$/g, '');
    if (cleanRel) {
      const resolvedTarget = path.resolve(resolvedRoot, cleanRel);
      if (!isWithinRoot(resolvedTarget)) {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        return res.end('Not Found');
      }

      const candidateIndex = path.resolve(resolvedTarget, 'index.html');
      if (isWithinRoot(candidateIndex) && fs.existsSync(candidateIndex)) {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        return res.end(fs.readFileSync(candidateIndex, 'utf8'));
      }

      if (fs.existsSync(resolvedTarget) && fs.statSync(resolvedTarget).isFile()) {
        return next();
      }
    }

    const ext = path.extname(pathname).toLowerCase();
    if (!ext || ext === '.html') {
      const notFoundPath = path.resolve(resolvedRoot, '404.html');
      if (isWithinRoot(notFoundPath) && fs.existsSync(notFoundPath)) {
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
          server.middlewares.use(createStaticMpaMiddleware(path.resolve(import.meta.dirname, 'public')));
        },
        configurePreviewServer(server) {
          server.middlewares.use(createStaticMpaMiddleware(path.resolve(import.meta.dirname, 'dist')));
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
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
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
