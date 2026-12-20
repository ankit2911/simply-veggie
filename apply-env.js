// Reads IS_PROD from .env (or from the environment) and writes env.js. Run:  node apply-env.js
const fs = require('fs');
let v = process.env.IS_PROD;
if (v === undefined && fs.existsSync('.env')) {
  const m = fs.readFileSync('.env', 'utf8').match(/^\s*IS_PROD\s*=\s*(\S+)/m);
  if (m) v = m[1];
}
const isProd = String(v ?? '1').replace(/['"]/g, '') !== '0';
fs.writeFileSync('env.js', `window.SV_ENV = { IS_PROD: ${isProd} };\n`);
console.log(`Order button -> ${isProd ? 'PRODUCTION (order.sveggie.co.in)' : 'DEV (dev.web.sveggie.co.in)'}`);
