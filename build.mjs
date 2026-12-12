// Menggabungkan css/, src/, dan data/projects.json menjadi SATU file: dist/index.html
// (dipakai untuk publish sebagai artifact Claude; untuk GitHub Pages tidak wajib build).
import { build } from 'esbuild';
import fs from 'node:fs';

const cssFiles = ['tokens', 'base', 'header', 'hero', 'sections', 'work', 'experience', 'contact', 'responsive'];
const css = cssFiles.map((n) => fs.readFileSync(`css/${n}.css`, 'utf8')).join('\n');
const out = await build({ entryPoints: ['src/main.js'], bundle: true, format: 'iife', target: 'es2020', write: false });
const js = out.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const seed = fs.readFileSync('data/projects.json', 'utf8').trim().replace(/</g, '\\u003c');

const html = fs.readFileSync('index.html', 'utf8')
  .replace(/<link rel="stylesheet" href="css\/[^>]+>\n?/g, '')
  .replace('</head>', `<style>\n${css}</style>\n</head>`)
  .replace(/<script type="module"[^>]*><\/script>/, () => `<script type="application/json" id="seed">${seed}</script>\n<script>\n${js}</script>`);

fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/index.html', html);
console.log('dist/index.html', html.length, 'bytes');
