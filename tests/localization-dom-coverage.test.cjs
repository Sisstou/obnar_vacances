const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ar = require('../locales/ar.json');

const exactMessages = new Set(Object.values(ar));
const messageTemplates = Object.values(ar).filter((value) => /\{[a-zA-Z][\w]*\}/.test(value));
const htmlFiles = ['index.html', 'staging.html'];

function normalizeVisibleText(value) {
  return value
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function isCovered(message) {
  if (exactMessages.has(message)) return true;
  return messageTemplates.some((template) => template.startsWith(message));
}

test('literal textContent, innerText and innerHTML assignments have Arabic dictionary coverage', () => {
  for (const file of htmlFiles) {
    const source = fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
    const pattern = /\.\s*(?:textContent|innerText|innerHTML)\s*=\s*(['"`])((?:\\.|(?!\1)[\s\S])*)\1/g;

    for (const match of source.matchAll(pattern)) {
      const message = normalizeVisibleText(match[2]);
      if (!/[\u0600-\u06FF]/.test(message)) continue;
      assert.ok(isCovered(message),
        file + ' has an untranslated DOM assignment: ' + message);
    }
  }
});

test('production and staging expose the same dynamic DOM-assignment coverage', () => {
  function collect(file) {
    const source = fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
    const pattern = /\.\s*(?:textContent|innerText|innerHTML)\s*=\s*(['"`])((?:\\.|(?!\1)[\s\S])*)\1/g;
    return [...source.matchAll(pattern)]
      .map((match) => normalizeVisibleText(match[2]))
      .filter((message) => /[\u0600-\u06FF]/.test(message))
      .sort();
  }
  assert.deepEqual(collect('index.html'), collect('staging.html'));
});
