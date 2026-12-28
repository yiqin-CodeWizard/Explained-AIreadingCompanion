const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
for (const file of ['site/config.json', 'tools/build-site.cjs', 'site/CNAME']) {
  assert(!fs.existsSync(path.join(root, file)), file);
}
for (const edition of ['explained-extension', 'explained-extension-yellow', 'extension-wasm-offline']) {
  const src = fs.readFileSync(path.join(root, edition, 'welcome.js'), 'utf8');
  const base = src.match(/const siteURL = [^;]+;/)[0];
  const code = src.match(/const languagePath = [\s\S]*?url\.hash = 'practice';/)[0];
  for (const [language, prefix] of [['en',''],['zh-CN','zh-cn/'],['zh-TW','zh-tw/'],['unknown','']]) {
    const href = vm.runInNewContext(base + code + 'url.href', { URL, prefs: { language } });
    assert.equal(href, 'https://utopia-ft.com/' + prefix + 'try/?entry=welcome#practice', edition);
  }
}
console.log('All 12 extension practice destinations passed.');
