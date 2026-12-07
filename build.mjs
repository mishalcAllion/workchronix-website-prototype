// Builds the static site into docs/ (the GitHub Pages folder). No dependencies.
// Run: node build.mjs
import { mkdirSync, writeFileSync, copyFileSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { home, modulesIndex, modulePage, signIn, demo, aiPage, accessPage, MODULES } from './src/site.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, 'docs');

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, 'modules'), { recursive: true });
mkdirSync(join(out, 'assets'), { recursive: true });

const write = (path, html) => writeFileSync(join(out, path), html);
write('index.html', home());
write('sign-in.html', signIn());
write('demo.html', demo());
write('ai.html', aiPage());
write('access.html', accessPage());
write('modules/index.html', modulesIndex());
for (const m of MODULES) write(`modules/${m.slug}.html`, modulePage(m));

copyFileSync(join(here, 'assets', 'site.css'), join(out, 'assets', 'site.css'));
copyFileSync(join(here, 'assets', 'site.js'), join(out, 'assets', 'site.js'));

// Favicons are copies from the approved logo pack (concept F3), kept in assets/favicon/.
const fav = (file, to = file) => {
  const src = join(here, 'assets', 'favicon', file);
  if (existsSync(src)) copyFileSync(src, join(out, to));
  else console.warn(`missing ${src}`);
};
fav('favicon.ico');
fav('favicon.svg');
fav('apple-touch-icon.png');

// A prototype: keep it out of search engines, and let Pages serve files as they are.
writeFileSync(join(out, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
writeFileSync(join(out, '.nojekyll'), '');

console.log(`Built ${6 + MODULES.length} pages into docs/`);
