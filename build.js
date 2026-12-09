#!/usr/bin/env node
// Compila src/app.jsx -> app.bundle.js (JS normal, minificado) para que el celular
// no tenga que descargar Babel (3 MB) ni traducir el JSX en cada apertura.
// Uso:  npm install   (una vez)
//       npm run build (después de cada cambio en src/app.jsx)
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const esbuild = require('esbuild');

const ROOT = __dirname;
const SRC = path.join(ROOT, 'src', 'app.jsx');
const OUT = path.join(ROOT, 'app.bundle.js');
const HTML = path.join(ROOT, 'Calculadora_Joyeria.html');

const { code } = esbuild.transformSync(fs.readFileSync(SRC, 'utf8'), {
  loader: 'jsx',
  jsx: 'transform',          // React.createElement (React global por UMD)
  minify: true,
  target: ['es2018', 'safari13'],
  sourcefile: 'src/app.jsx',
});
fs.writeFileSync(OUT, code);

// Cache-busting: la página pide app.bundle.js?v=<hash del contenido>
const hash = crypto.createHash('sha256').update(code).digest('hex').slice(0, 10);
const html = fs.readFileSync(HTML, 'utf8');
const re = /<script src="app\.bundle\.js(\?v=[0-9a-f]*)?"><\/script>/;
if (!re.test(html)) throw new Error('No se encontró <script src="app.bundle.js"> en Calculadora_Joyeria.html');
fs.writeFileSync(HTML, html.replace(re, `<script src="app.bundle.js?v=${hash}"></script>`));

// El service worker guarda la misma URL al instalarse (y al cambiar, el celular detecta la versión nueva)
const SW = path.join(ROOT, 'sw.js');
const sw = fs.readFileSync(SW, 'utf8');
const swRe = /'\.\/app\.bundle\.js(\?v=[0-9a-f]*)?'/;
if (!swRe.test(sw)) throw new Error("No se encontró './app.bundle.js' en sw.js");
fs.writeFileSync(SW, sw.replace(swRe, `'./app.bundle.js?v=${hash}'`));

console.log(`app.bundle.js listo (${(code.length / 1024).toFixed(0)} KB, v=${hash})`);
