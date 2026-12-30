import { createServer } from 'vite';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' });
try {
  const { render, pageMetadata, structuredData, publicPaths, staging } = await server.ssrLoadModule('/src/entry-server.tsx');
  let template = await readFile('dist/index.html', 'utf8');
  if (staging && process.env.VITE_PREVIEW_ORIGIN) {
    const preview = new URL(process.env.VITE_PREVIEW_ORIGIN);
    if (preview.protocol !== 'https:' || !preview.hostname.endsWith('.netlify.app')) throw Error('Invalid preview host');
    template = template.replaceAll('https://nccg.ca/images/nccg-social.png', preview.origin + '/images/nccg-social.png');
  }
  const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
  const cloud = 'https://res.cloudinary.com/dzytbkc5l/image/upload/';
  const peopleHero = 'v1766885184/liam/hero_2_m5kicm.png';
  const operationsLanding = '/images/operations/landing.webp';
  const preload = (href, extra = '') => `<link rel="preload" as="image" href="${href}"${extra} fetchpriority="high">`;
  // Each route preloads only the photograph it paints first.
  const preloads = {
    '/': preload(`${cloud}f_auto,q_auto,w_700/${peopleHero}`, ' media="(max-width:720px)"') + preload(`${cloud}f_auto,q_auto,w_1200/${peopleHero}`, ' media="(min-width:721px)"') + preload(operationsLanding),
    '/people': preload(`${cloud}f_auto,q_auto,w_900/${peopleHero}`, ' media="(max-width:700px)"') + preload(`${cloud}f_auto,q_auto,w_1600/${peopleHero}`, ' media="(min-width:701px)"'),
    '/workbooks': preload('/images/workbooks/notebook.webp'),
    '/operations': preload('/images/operations/hero-mobile.webp', ' media="(max-width:700px)"') + preload('/images/operations/hero.webp', ' media="(min-width:701px)"'),
  };
  for (const path of [...publicPaths, '/404']) {
    const meta = pageMetadata(path);
    let html = template.replace(/<title>.*?<\/title>/s, `<title>${escape(meta.title)}</title>`);
    for (const [key, value] of Object.entries({ description: meta.description, robots: meta.robots, 'og:title': meta.title, 'og:description': meta.description, 'og:url': meta.url, 'twitter:title': meta.title, 'twitter:description': meta.description })) {
      html = html.replace(new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*("\\s*/?>)`), (_, a, b) => a + escape(value) + b);
    }
    html = html.replace(/(<link rel="canonical" href=")[^"]*/, '$1' + meta.url).replace(/(<link rel="alternate" href=")[^"]*/, '$1' + meta.url);
    html = html.replace('<div id="root"></div>', () => `<div id="root">${render(path)}</div>`);
    if (preloads[path]) html = html.replace('</head>', `${preloads[path]}</head>`);
    html = html.replace('</head>',  `<script type="application/ld+json" data-nccg-schema>${JSON.stringify(structuredData(path)).replaceAll('<', '\\u003c')}</script></head>`);
    if (path === '/404') html = html.replace(/<link rel="(?:canonical|alternate)"[^>]*>/g, '').replace(/<script type="application\/ld\+json" data-nccg-schema>.*?<\/script>/s, '');
    const file = path === '/' ? 'dist/index.html' : path === '/404' ? 'dist/404.html' : `dist${path}/index.html`;
    if (path !== '/' && path !== '/404') await mkdir(`dist${path}`, { recursive: true });
    await writeFile(file, html);
    console.log('Prerendered', file);
  }
  if (staging) {
    // Preview deployments stay out of search engines and never claim the production sitemap.
    await writeFile('dist/robots.txt', 'User-agent: *\nDisallow: /\n');
    await writeFile('dist/_headers', '/*\n  X-Robots-Tag: noindex, nofollow\n');
    console.log('Staging build: indexing disabled');
  }
} finally { await server.close(); }
