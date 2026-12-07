// Monta a pasta www/: copia src/ e embute o Three.js LOCALMENTE (sem CDN).
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), src = path.join(root, 'src'), www = path.join(root, 'www');
fs.rmSync(www, { recursive: true, force: true });
fs.mkdirSync(path.join(www, 'lib'), { recursive: true });
for (const f of fs.readdirSync(src)) fs.cpSync(path.join(src, f), path.join(www, f), { recursive: true });
const three = path.join(root, 'node_modules', 'three', 'build', 'three.min.js');
if (!fs.existsSync(three)) { console.error('ERRO: three.min.js nao encontrado. Rode "npm install" antes.'); process.exit(1); }
const dest = path.join(www, 'lib', 'three.min.js');
fs.copyFileSync(three, dest);
const kb = Math.round(fs.statSync(dest).size / 1024);
if (kb < 300) { console.error('ERRO: three.min.js parece invalido (' + kb + ' KB).'); process.exit(1); }
console.log('www pronto. Three.js embutido localmente (' + kb + ' KB).');
