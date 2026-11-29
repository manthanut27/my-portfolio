import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrOutDir = path.join(distDir, '.ssr');

async function prerender() {
  const templatePath = path.join(distDir, 'index.html');
  const template = await fs.readFile(templatePath, 'utf-8');

  if (!template.includes('<div id="root"></div>')) {
    throw new Error('Expected <div id="root"></div> placeholder in dist/index.html');
  }

  await build({
    root: rootDir,
    logLevel: 'silent',
    build: {
      ssr: 'src/entry-server.tsx',
      outDir: ssrOutDir,
      emptyOutDir: true,
      rollupOptions: {
        output: {
          format: 'esm',
          entryFileNames: 'entry-server.mjs',
        },
      },
    },
  });

  try {
    const entryUrl = pathToFileURL(path.join(ssrOutDir, 'entry-server.mjs')).href;
    const { render } = await import(entryUrl);

    const homeHtml = render('/');
    if (
      !homeHtml ||
      !homeHtml.includes('Manthan Utekar') ||
      !homeHtml.includes('manthanut') ||
      !homeHtml.includes('Shipped projects') ||
      !homeHtml.includes('Eva Bloom')
    ) {
      throw new Error('Prerendered homepage HTML is missing expected identity markers');
    }

    const indexHtml = template
      .replace('<div id="root"></div>', () => `<div id="root">${homeHtml}</div>`)
      .replace(/\s*<noscript>[\s\S]*?<\/noscript>/, '');

    await fs.writeFile(templatePath, indexHtml, 'utf-8');

    const buildNoIndexPage = (appHtml, { title, description }) =>
      template
        .replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`)
        .replace(/\s*<noscript>[\s\S]*?<\/noscript>/, '')
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
        .replace(
          /<meta name="title" content="[^"]*"\s*\/?>/,
          `<meta name="title" content="${title}" />`
        )
        .replace(
          /<meta name="description" content="[^"]*"\s*\/?>/,
          `<meta name="description" content="${description}" />`
        )
        .replace(/\s*<meta name="keywords"[^>]*\/?>/, '')
        .replace(
          /<meta name="robots" content="[^"]*"\s*\/?>/,
          '<meta name="robots" content="noindex, nofollow" />'
        )
        .replace(/\s*<link rel="canonical"[^>]*\/?>/, '')
        .replace(/\s*<meta property="og:[^"]*"[^>]*\/?>/g, '')
        .replace(/\s*<meta name="twitter:[^"]*"[^>]*\/?>/g, '')
        .replace(/\s*<!-- Open Graph \/ Facebook -->/, '')
        .replace(/\s*<!-- Twitter -->/, '')
        .replace(/\s*<!-- Structured Data \(JSON-LD\)[\s\S]*?<\/script>/, '');

    const notFoundHtml = render('/404');
    if (!notFoundHtml.includes('Page not found')) {
      throw new Error('Prerendered 404 HTML is missing expected marker');
    }
    await fs.writeFile(
      path.join(distDir, '404.html'),
      buildNoIndexPage(notFoundHtml, {
        title: '404: Page Not Found | Manthan Utekar',
        description:
          "The page you requested could not be found on Manthan Utekar's portfolio.",
      }),
      'utf-8'
    );

    const shadowHtml = render('/shadow');
    if (!shadowHtml.includes('you found the shadow')) {
      throw new Error('Prerendered shadow HTML is missing expected marker');
    }
    await fs.writeFile(
      path.join(distDir, 'shadow.html'),
      buildNoIndexPage(shadowHtml, {
        title: 'Shadow Archive // Manthan Utekar',
        description:
          'You found the shadow archive — a secret terminal easter egg by Manthan Utekar.',
      }),
      'utf-8'
    );

    const emptyHtml = render('/empty');
    if (!emptyHtml.includes('No Artifacts Found')) {
      throw new Error('Prerendered empty HTML is missing expected marker');
    }
    await fs.writeFile(
      path.join(distDir, 'empty.html'),
      buildNoIndexPage(emptyHtml, {
        title: 'Empty State // Manthan Utekar',
        description:
          "Empty state page preview in Manthan Utekar's creative engineering portfolio.",
      }),
      'utf-8'
    );
  } finally {
    await fs.rm(ssrOutDir, { recursive: true, force: true });
  }
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
