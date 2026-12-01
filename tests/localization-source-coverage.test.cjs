const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ar = require('../locales/ar.json');

const dictionaryValues = new Set(Object.values(ar));
const htmlFiles = ['index.html', 'staging.html'].filter((file) =>
  fs.existsSync(path.join(__dirname, '..', file))
);

function getVisibleMarkup(source) {
  return source
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
}

function getArabicTextNodes(markup) {
  return [...new Set([...markup.matchAll(/>([^<>]+)</g)]
    .map((match) => match[1].replace(/\s+/g, ' ').trim())
    .filter((value) => value.length > 1 && /[\u0600-\u06FF]/.test(value)))];
}

test('all static Arabic HTML text nodes have dictionary translations', () => {
  assert.ok(htmlFiles.length > 0, 'No HTML page found for localization coverage.');
  for (const file of htmlFiles) {
    const source = fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
    const markup = getVisibleMarkup(source);
    for (const value of getArabicTextNodes(markup)) {
      assert.ok(dictionaryValues.has(value), file + ' has untranslated text: ' + value);
    }
  }
});

test('Arabic placeholders, titles, accessible names and image alternatives have translations', () => {
  const attributeNames = ['placeholder', 'title', 'aria-label', 'alt'];
  for (const file of htmlFiles) {
    const source = fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
    const markup = getVisibleMarkup(source);
    for (const name of attributeNames) {
      const pattern = new RegExp(name + "=[\"']([^\"']+)[\"']", 'gi');
      const values = [...new Set([...markup.matchAll(pattern)]
        .map((match) => match[1])
        .filter((value) => /[\u0600-\u06FF]/.test(value)))];
      for (const value of values) {
        assert.ok(dictionaryValues.has(value),
          file + ' has untranslated ' + name + ' text: ' + value);
      }
    }
  }
});

test('legacy commission-inclusive price wording stays out of visitor-facing hints', () => {
  const legacy = "اختر تاريخ الوصول والمغادرة لاحتساب السعر شاملاً عمولة المنصة.";
  const replacement = ar['search.priceCalculationHint'];
  assert.ok(replacement, 'The neutral price-calculation hint must be translated.');
  assert.notEqual(replacement, legacy);
  for (const file of htmlFiles) {
    const source = fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
    assert.equal(source.includes(legacy), false, file + ' still contains the retired commission wording.');
    assert.equal(source.includes(replacement), true, file + ' is missing the neutral price-calculation hint.');
  }
});
