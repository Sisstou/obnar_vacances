import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const require = createRequire(import.meta.url);
const ts = require('typescript');
const testDir = dirname(fileURLToPath(import.meta.url));
const componentPath = resolve(testDir, '../src/components/BookingSummaryCard.tsx');

function renderBookingSummary(props) {
  const source = readFileSync(componentPath, 'utf8');
  const compiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.ReactJSX,
      esModuleInterop: true,
    },
    fileName: componentPath,
  });

  const module = { exports: {} };
  const jsxRuntime = {
    jsx: (type, elementProps) => ({ type, props: elementProps ?? {} }),
    jsxs: (type, elementProps) => ({ type, props: elementProps ?? {} }),
    Fragment: 'Fragment',
  };
  const reactNative = {
    StyleSheet: { create: (styles) => styles },
    Text: 'Text',
    View: 'View',
  };
  const localRequire = (specifier) => {
    if (specifier === 'react') return {};
    if (specifier === 'react-native') return reactNative;
    if (specifier === 'react/jsx-runtime') return jsxRuntime;
    throw new Error(`Unexpected component dependency: ${specifier}`);
  };

  vm.runInNewContext(compiled.outputText, {
    exports: module.exports,
    module,
    require: localRequire,
  }, { filename: componentPath });

  return module.exports.BookingSummaryCard(props);
}

function findNodes(node, predicate, matches = []) {
  if (!node || typeof node !== 'object') return matches;
  if (predicate(node)) matches.push(node);
  const children = node.props?.children;
  for (const child of Array.isArray(children) ? children : [children]) {
    findNodes(child, predicate, matches);
  }
  return matches;
}

const baseProps = {
  locale: 'ar',
  stayTitle: 'إقامة تجريبية',
  checkInDate: '2026-11-29',
  checkOutDate: '2026-12-02',
  guestCount: 2,
  pricePerNight: 4000,
};

test('valid ISO dates render a three-night price summary', () => {
  const tree = renderBookingSummary(baseProps);
  const alerts = findNodes(
    tree,
    (node) => node.type === 'Text' && node.props.accessibilityRole === 'alert',
  );

  assert.equal(alerts.length, 0, 'valid dates must not show the date error');
  const nightCount = findNodes(
    tree,
    (node) => node.type === 'Text' && node.props.children === '3',
  );
  assert.ok(nightCount.length > 0, 'three nights should be calculated');
});

test('impossible calendar dates are rejected', () => {
  const tree = renderBookingSummary({
    ...baseProps,
    checkInDate: '2026-02-30',
  });
  const alerts = findNodes(
    tree,
    (node) => node.type === 'Text' && node.props.accessibilityRole === 'alert',
  );

  assert.equal(alerts.length, 1, 'an impossible date must show the validation error');
});

test('departure on or before arrival is rejected', () => {
  for (const checkOutDate of ['2026-11-29', '2026-11-28']) {
    const tree = renderBookingSummary({ ...baseProps, checkOutDate });
    const alerts = findNodes(
      tree,
      (node) => node.type === 'Text' && node.props.accessibilityRole === 'alert',
    );
    assert.equal(alerts.length, 1, `departure ${checkOutDate} must be rejected`);
  }
});

test('malformed date strings are rejected', () => {
  const tree = renderBookingSummary({
    ...baseProps,
    checkInDate: '29-11-2026',
  });
  const alerts = findNodes(
    tree,
    (node) => node.type === 'Text' && node.props.accessibilityRole === 'alert',
  );

  assert.equal(alerts.length, 1, 'non-ISO dates must show the validation error');
});
