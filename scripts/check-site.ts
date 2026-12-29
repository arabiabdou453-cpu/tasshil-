/** Checks the built site in dist/: links, anchors, page metadata, and that French and Arabic match. */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
if (!existsSync(dist)) throw new Error('Run "npm run build" first.');

const problems: string[] = [];
const files = readdirSync(dist, { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.html'));
const pages = new Map(files.map((f) => [`/${f.replace(/(^|\/)index\.html$|\.html$/, '')}`, readFileSync(join(dist, f), 'utf8')]));
const all = (html: string, pattern: RegExp) => [...html.matchAll(pattern)].map((m) => m[1]!);
const content = (html: string) => html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/g, '');

for (const [url, html] of pages) {
  const report = (text: string) => problems.push(`${url}: ${text}`);

  for (const link of all(content(html), /\s(?:href|src|poster)="([^"]+)"/g)) {
    if (/^(https?:|tel:|mailto:|data:)/.test(link)) continue;
    const [path, hash] = link.split('#') as [string, string?];
    const target = path || url;
    if (!pages.has(target) && !existsSync(join(dist, target))) report(`broken link ${link}`);
    else if (hash && !pages.get(target)?.includes(`id="${hash}"`)) report(`missing anchor ${link}`);
  }

  if (!/^\/(fr|ar)(\/|$)/.test(url)) continue;
  if (all(html, /<(h1)\b/g).length !== 1) report('needs exactly one h1');
  if (!all(html, /<title>([^<]+)<\/title>/g)[0]) report('no title');
  const description = all(html, /<meta name="description" content="([^"]+)"/g)[0] ?? '';
  if (description.length < 40 || description.length > 170) report(`description is ${description.length} characters`);
  if (/<img(?![^>]*\salt=)/.test(html)) report('image without alt');
  if (/\bundefined\b|\[object Object\]/.test(content(html))) report('unresolved value in the text');

  const twin = url.replace(/^\/(fr|ar)/, (_, lang) => (lang === 'fr' ? '/ar' : '/fr'));
  const shape = (page: string) => all(content(page).split('<body')[1]!, /<(\/?[a-z][a-z0-9]*)\b/gi).join(' ');
  if (!pages.has(twin)) report(`no ${twin} version`);
  else if (url.startsWith('/fr') && shape(html) !== shape(pages.get(twin)!)) report(`structure differs from ${twin}`);
}

const titles = [...pages].flatMap(([, html]) => all(html, /<title>([^<]+)<\/title>/g));
if (new Set(titles).size !== titles.length) problems.push('two pages share the same title');

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`${pages.size} pages checked in ${relative(process.cwd(), dist) || dist}: no problem found.`);
