const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ar = require('../locales/ar.json');

const exactMessages = new Set(Object.values(ar));
const messageTemplates = Object.values(ar).filter((value) => /\{[a-zA-Z][\w]*\}/.test(value));
const htmlFiles = ['index.html', 'staging.html'].filter((file) =>
  fs.existsSync(path.join(__dirname, '..', file))
);

function isCovered(message) {
  if (exactMessages.has(message)) return true;
  return messageTemplates.some((template) => template.startsWith(message));
}

test('Arabic alert, confirm, prompt and message literals have translations', () => {
  assert.ok(htmlFiles.length > 0, 'No HTML page found for message coverage.');
  const pattern = /\b(?:alert|confirm|prompt|msg)\s*\(\s*(['"\x60])((?:\\.|(?!\1)[\s\S])*)\1/g;

  for (const file of htmlFiles) {
    const source = fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
    for (const match of source.matchAll(pattern)) {
      const message = match[2].replace(/\s+/g, ' ').trim();
      if (!/[\u0600-\u06FF]/.test(message)) continue;
      assert.ok(isCovered(message), file + ' has an untranslated message literal: ' + message);
    }
  }
});
