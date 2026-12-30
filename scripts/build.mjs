import { build as viteBuild } from 'vite';
import { build as bundle } from 'esbuild';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const pages = process.argv.includes('--pages');
const client = 'dist/client';
const mode = pages ? 'pages' : 'production';
const temporary = '.build';
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
await rm('dist', { recursive: true, force: true });
await mkdir(temporary, { recursive: true });
try {
  await viteBuild({ mode });
  await bundle({
    entryPoints: ['src/prerender.tsx'], outfile: temporary + '/render.mjs', bundle: true,
    platform: 'node', packages: 'external', format: 'esm', jsx: 'automatic',
    define: { __STATIC_PAGES__: JSON.stringify(pages) },
  });
  const { owner, projects, details, makeVCard, renderHome, renderProjectDocument } = await import(pathToFileURL(path.resolve(temporary, 'render.mjs')).href);
  const original = await readFile(client + '/index.html', 'utf8');
  const origin = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : '');
  const base = origin ? new URL(origin.replace(/\/?$/, '/')) : undefined;
  function pageMeta(relative) {
    if (!base) return '';
    const url = escape(new URL(relative, base).href);
    return '<link rel="canonical" href="' + url + '"><meta property="og:url" content="' + url + '"><meta property="og:image" content="' + escape(new URL('media/portrait.webp', base).href) + '">';
  }
  await mkdir(client + '/data', { recursive: true });
  await mkdir(client + '/projekty', { recursive: true });
  const person = { '@context': 'https://schema.org', '@type': 'Person', name: owner.name, url: base?.href, sameAs: [owner.github, owner.linkedin], affiliation: { '@type': 'CollegeOrUniversity', name: 'Univerzita Hradec Králové' } };
  const personTag = '<script type="application/ld+json">' + JSON.stringify(person) + '</script>';
  if (!original.includes('<!--app-html-->')) throw new Error('index.html has lost its <!--app-html--> mark, so nothing would be prerendered.');
  await writeFile(client + '/index.html', original.replace('<!--app-html-->', renderHome()).replace('</head>', pageMeta('') + personTag + '</head>'));
  await writeFile(client + '/Adam-Picka.vcf', makeVCard());
  await writeFile(client + '/.nojekyll', '');
  const packages = ['react', 'react-dom', 'scheduler'];
  const notices = await Promise.all(packages.map(async name =>
    name + '\n\n' + await readFile('node_modules/' + name + '/LICENSE', 'utf8')
  ));
  await writeFile(client + '/third-party-licenses.txt', notices.join('\n\n'));
  for (const project of projects) {
    const id = project.id;
    const detailPage = renderProjectDocument(original, project, pageMeta('projekty/' + id + '.html'));
    await writeFile(client + '/projekty/' + id + '.html', detailPage);
    await writeFile(client + '/data/' + id + '.json', JSON.stringify(details[id]));
  }
  console.log('Built the portfolio and ' + projects.length + ' case study pages (' + mode + ').');
} finally {
  await rm(temporary, { recursive: true, force: true });
}
