import { readFile } from 'node:fs/promises';
import { defineConfig, type Connect, type ViteDevServer } from 'vite';
import { makeVCard, portfolioApi } from './server/api.ts';
import { projects } from './src/content/portfolio.ts';
import { details } from './server/details.ts';

const apiMiddleware: Connect.NextHandleFunction = async (req, res, next) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  if (!url.pathname.startsWith('/api/')) return next();
  const response = portfolioApi(new Request(url, { method: req.method }));
  res.writeHead(response.status, Object.fromEntries(response.headers));
  res.end(await response.text());
};

function developmentDocuments(server: ViteDevServer): Connect.NextHandleFunction {
  return async (req, res, next) => {
    const { pathname } = new URL(req.url ?? '/', 'http://localhost');
    const file = /^\/(projekty|data)\/([a-z-]+)\.(html|json)$/.exec(pathname);
    if (pathname === '/Adam-Picka.vcf') {
      res.writeHead(200, { 'Content-Type': 'text/vcard; charset=utf-8' });
      return res.end(makeVCard());
    }
    if (!file) return next();
    const project = projects.find(item => item.id === file[2]);
    if (!project) { res.writeHead(404); return res.end(); }
    if (file[1] === 'data' && file[3] === 'json') {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      return res.end(JSON.stringify(details[project.id]));
    }
    if (file[1] !== 'projekty' || file[3] !== 'html') return next();
    try {
      const template = await readFile('index.html', 'utf8');
      const { renderProjectDocument } = await server.ssrLoadModule('/src/prerender.tsx');
      const html = await server.transformIndexHtml(pathname, renderProjectDocument(template, project));
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(html);
    } catch (error) { next(error); }
  };
}

export default defineConfig(({ mode }) => ({
  base: './',
  esbuild: { jsx: 'automatic' },
  define: { __STATIC_PAGES__: JSON.stringify(mode === 'pages') },
  build: { outDir: 'dist/client', emptyOutDir: true },
  server: { allowedHosts: ['terminal.local'], host: '0.0.0.0' },
  plugins: [{
    name: 'portfolio-api',
    configureServer(server) {
      server.middlewares.use(apiMiddleware);
      server.middlewares.use(developmentDocuments(server));
    },
    configurePreviewServer(server) { server.middlewares.use(apiMiddleware); },
  }],
}));
