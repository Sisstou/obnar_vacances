const test = require('node:test');
const assert = require('node:assert/strict');
const ar = require('../locales/ar.json');
const fr = require('../locales/fr.json');
const { normalizeLocale, getDirection, createTranslator } = require('../locales/i18n.js');

test('locale normalization supports Arabic and French regional tags', () => {
  assert.equal(normalizeLocale('fr'), 'fr');
  assert.equal(normalizeLocale('fr-FR'), 'fr');
  assert.equal(normalizeLocale('ar-DZ'), 'ar');
  assert.equal(normalizeLocale('unknown'), 'ar');
});

test('writing direction follows the selected locale metadata', () => {
  assert.equal(getDirection('ar', { ar, fr }), 'rtl');
  assert.equal(getDirection('fr', { ar, fr }), 'ltr');
});

test('translator returns the selected locale value', () => {
  const t = createTranslator({ ar, fr }, 'fr');
  assert.equal(t('nav.search'), fr['nav.search']);
});

test('translator falls back to Arabic when a French key is missing', () => {
  const t = createTranslator({ ar, fr: {} }, 'fr');
  assert.equal(t('nav.search'), ar['nav.search']);
});

test('translator returns the stable key when both locales lack it', () => {
  const t = createTranslator({ ar, fr }, 'fr');
  assert.equal(t('missing.exampleKey'), 'missing.exampleKey');
});

test('translator interpolates supplied values without changing dictionaries', () => {
  const t = createTranslator({ ar, fr }, 'fr');
  assert.equal(t('message.bookingRequestCreated', { reference: 'OBN-2048' }),
    'Votre demande de réservation a été envoyée. Référence : OBN-2048');
  assert.equal(fr['message.bookingRequestCreated'].includes('{reference}'), true);
});

test('translator preserves placeholders when parameters are missing', () => {
  const t = createTranslator({ ar, fr }, 'fr');
  assert.equal(t('message.bookingRequestCreated'),
    'Votre demande de réservation a été envoyée. Référence : {reference}');
});

test('translator rejects missing dictionary collections', () => {
  assert.throws(() => createTranslator(null, 'ar'), /locale dictionary collection/);
});

test('text translator maps exact Arabic UI copy to the selected locale', () => {
  const t = createTranslator({ ar, fr }, 'fr');
  assert.equal(t.text('شخص واحد'), '1 personne');
});

test('text translator interpolates dynamic Arabic message templates', () => {
  const t = createTranslator({ ar, fr }, 'fr');
  assert.equal(
    t.text('تم إرسال طلب الحجز بنجاح. رقم الحجز: OBN-2048'),
    'Votre demande de réservation a été envoyée. Référence : OBN-2048'
  );
});

test('text translator preserves unknown content and Arabic locale text', () => {
  const frTranslator = createTranslator({ ar, fr }, 'fr');
  const arTranslator = createTranslator({ ar, fr }, 'ar');
  assert.equal(frTranslator.text('User supplied title'), 'User supplied title');
  assert.equal(arTranslator.text('شخص واحد'), 'شخص واحد');
});

test('text translator handles dynamic remaining-photo limits', () => {
  const t = createTranslator({ ar, fr }, 'fr');
  assert.equal(
    t.text('يمكنك إضافة 3 صورة فقط لهذه الإقامة.'),
    'Vous ne pouvez ajouter que 3 photo(s) à cet hébergement.'
  );
});
