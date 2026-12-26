// Copiază datele din public/config.js pentru varianta construită (textul văzut de Google).
import { readFileSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';
const window = {};
vm.runInNewContext(readFileSync('public/config.js', 'utf8'), { window });
writeFileSync('lib/site.json', JSON.stringify(window.SITE, null, 2) + '\n');
