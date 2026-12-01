const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const htmlFiles = ['index.html', 'staging.html'];
const policy = fs.readFileSync(path.join(root, 'locales/POLICY-REVIEW.md'), 'utf8');

test('unresolved cancellation-policy translations remain explicitly documented', () => {
  assert.match(policy, /Do not wire these strings into the live UI/i);
  assert.match(policy, /cancellation\.ownerCancelRefundPolicy/);
  assert.match(policy, /cancellation\.ownerCancellationRuleDetailed/);
  assert.match(policy, /re-rented/i);
});

test('production and staging do not activate the localization runtime before policy review', () => {
  for (const file of htmlFiles) {
    const source = fs.readFileSync(path.join(root, file), 'utf8');
    assert.doesNotMatch(source, /OBNAR_I18N/,
      file + ' must not activate the localization runtime before policy review is complete.');
    assert.doesNotMatch(source, /locales\/(?:i18n\.js|ar\.json|fr\.json)/,
      file + ' must not load localization assets before runtime integration is approved.');
  }
});
