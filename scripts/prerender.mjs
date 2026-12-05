import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputDir = path.join(projectRoot, 'dist');
const templatePath = path.join(outputDir, 'index.html');

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function setMetaContent(html, attribute, key, value) {
  const escaped = escapeHtml(value);
  const pattern = new RegExp(`(<meta\\s+${attribute}="${key}"\\s+content=")[^"]*(")`, 's');
  if (!pattern.test(html)) {
    throw new Error(`Could not find meta tag: ${attribute}=${key}`);
  }
  return html.replace(pattern, (_match, before, after) => `${before}${escaped}${after}`);
}

function applyPageMetadata(template, route, room) {
  const title = room
    ? `${room.name} tại Thềm Homestay – Đà Lạt`
    : 'Thềm Homestay – Một khoảng dừng nhỏ giữa Đà Lạt';
  const description = room
    ? `${room.description} Khám phá ${room.name} tại Thềm Homestay, Đà Lạt.`
    : 'Thềm Homestay – Một khoảng dừng nhỏ giữa Đà Lạt. Không gian ấm cúng, gần gũi và bình yên dành cho những ngày bạn muốn sống chậm.';
  const canonical = `https://themhomestay.com${route === '/' ? '/' : route}`;

  let html = template.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  html = setMetaContent(html, 'name', 'description', description);
  html = setMetaContent(html, 'property', 'og:title', title);
  html = setMetaContent(html, 'property', 'og:description', description);
  html = setMetaContent(html, 'property', 'og:url', canonical);
  html = setMetaContent(html, 'name', 'twitter:title', title);
  html = setMetaContent(html, 'name', 'twitter:description', description);
  html = html.replace('</head>', `    <link rel="canonical" href="${escapeHtml(canonical)}" />\n  </head>`);
  return html;
}

const vite = await createServer({
  configFile: path.join(projectRoot, 'vite.config.ts'),
  root: projectRoot,
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.tsx');
  const { rooms } = await vite.ssrLoadModule('/src/data/rooms.ts');
  const template = await fs.readFile(templatePath, 'utf8');

  const routes = [
    { path: '/', room: null },
    ...rooms.map((room) => ({ path: `/rooms/${room.id}`, room })),
  ];

  for (const { path: route, room } of routes) {
    const markup = render(route);
    if (!/<h1(?:\s|>)/i.test(markup)) {
      throw new Error(`Prerendered route ${route} does not contain an H1.`);
    }

    let html = applyPageMetadata(template, route, room);
    const rootPattern = /(<div\s+id="root">)[\s\S]*?(<\/div>)/i;
    if (!rootPattern.test(html)) {
      throw new Error('Could not find #root in dist/index.html.');
    }
    html = html.replace(rootPattern, (_match, opening, closing) => `${opening}${markup}${closing}`);

    const outputPath = route === '/'
      ? templatePath
      : path.join(outputDir, route.slice(1), 'index.html');
    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, html, 'utf8');

    console.log(`Prerendered ${route} -> ${path.relative(projectRoot, outputPath)}`);
  }
} finally {
  await vite.close();
}
