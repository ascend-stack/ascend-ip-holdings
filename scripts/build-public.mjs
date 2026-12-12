import { copyFile, lstat, mkdir, readFile, realpath, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'public-site');

// Only these reviewed brochure files may enter the deployment.
const publicFiles = [
  'index.html',
  'technology.html',
  'evaluation.html',
  'industry-engagement.html',
  'privacy.html',
  'terms.html',
  'security.html',
  'construction.html',
  '404.html',
  'brand-preview.css',
  'brand-preview.js',
  'styles.css',
  'css/styles.css',
  'robots.txt',
  'sitemap.xml',
  '.well-known/security.txt',
  '_headers',
  'assets/ascend-mark.svg',
  'assets/ascend-display.webp',
  'assets/engineering-hero.webp',
  'assets/turbine-detail.webp',
  'assets/ascend-engineering-bg.png',
];

// Validate sources before replacing a previously built output directory.
for (const relative of publicFiles) {
  const source = path.join(root, relative);
  const resolved = await realpath(source);
  if (!(await lstat(source)).isFile() || !resolved.startsWith(root + path.sep)) {
    throw new Error(`Public source must be a regular file inside the repository: ${relative}`);
  }
}
const existing = await lstat(output).catch(error => {
  if (error.code !== 'ENOENT') throw error;
  return null;
});
if (existing && !existing.isDirectory()) {
  throw new Error('public-site must be a generated directory, not a file or symbolic link.');
}
await rm(output, { recursive: true, force: true });
for (const relative of publicFiles) {
  const destination = path.join(output, relative);
  await mkdir(path.dirname(destination), { recursive: true });
  await copyFile(path.join(root, relative), destination);
}
const homepage = await readFile(path.join(output, 'index.html'), 'utf8');
if (!homepage.includes('https://corporate.ascendstrategicholdingsllc.com/')) {
  throw new Error('The corporate portal entrance is missing.');
}
console.log(`Built ${publicFiles.length} public files in public-site.`);
