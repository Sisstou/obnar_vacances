const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const html = fs.readFileSync('index.html', 'utf8');
const staging = fs.readFileSync('staging.html', 'utf8');

function scriptBlocks(source) {
  return [...source.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)]
    .map((match) => match[1])
    .filter((script) => script.trim().length > 0);
}

test('all inline JavaScript parses without syntax errors', () => {
  [
    ['index.html', html],
    ['staging.html', staging]
  ].forEach(([filename, page]) => {
    const scripts = scriptBlocks(page);
    assert.ok(scripts.length > 0, 'Expected at least one inline script in ' + filename);
    scripts.forEach((source, index) => {
      assert.doesNotThrow(
        () => new vm.Script(source, { filename: filename + ':inline-script-' + (index + 1) }),
        'Inline script ' + (index + 1) + ' in ' + filename + ' must parse'
      );
    });
  });
});

test('signup exposes the three supported account types', () => {
  assert.match(html, /option value="traveler"/);
  assert.match(html, /option value="owner"/);
  assert.match(html, /option value="activity_provider"/);
});

test('main admin dashboard is gated by the main-admin RPC', () => {
  assert.match(html, /db\.rpc\('is_main_admin'\)/);
  assert.match(html, /if\(isAdmin!==true\)/);
});

test('test bookings are separated from launch booking statistics', () => {
  assert.match(html, /b\.is_test !== true/);
  assert.match(html, /b\.is_test === true/);
});

test('owner cancellation UI states the full-deposit refund rule', () => {
  assert.match(html, /إلغاء المالك مع الدفع المؤكد والعربون الموجب يستوجب استرداد العربون كاملاً/);
  assert.doesNotMatch(html, /يشترط إعادة تأجير العقار نفسه للتواريخ نفسها/);
});

test('mandatory material-mismatch refund cannot be rejected in admin UI', () => {
  assert.match(html, /mandatoryMismatchRefund/);
  assert.match(html, /'water_unavailable'/);
  assert.match(html, /'electricity_unavailable'/);
  assert.match(html, /'gas_unavailable'/);
  assert.match(html, /'missing_furniture'/);
  assert.match(html, /'location_mismatch'/);
  assert.match(html, /'property_mismatch'/);
  assert.match(html, /'description_mismatch'/);
  assert.match(html, /const refundOptions = mandatoryMismatchRefund\s*\?\s*\[\s*\['none'[\s\S]*?\['approve'/);
});

test('traveler cancellation and payment receipt use server-side RPCs', () => {
  assert.match(html, /db\.rpc\('request_booking_cancellation'/);
  assert.match(html, /db\.rpc\('submit_payment_receipt'/);
});

test('public business directory only loads approved businesses', () => {
  assert.match(html, /from\('local_businesses'\)[\s\S]{0,250}eq\('status','approved'\)/);
});

test('owner booking exports fetch fresh data scoped to the signed-in owner', () => {
  const start = html.indexOf('async function exportOwnerBookings(format){');
  const end = html.indexOf('window.exportOwnerBookings = exportOwnerBookings;', start);
  assert.ok(start >= 0 && end > start, 'Owner export handler must be globally available');
  const source = html.slice(start, end);
  assert.match(source, /\.eq\('owner_id',currentUser\.id\)/);
  assert.match(source, /\.in\('property_id',propertyIds\)/);
  assert.match(source, /check_in\|\|''\)\.slice\(0,4\)===String\(year\)/);
  assert.match(source, /window\.open\('','_blank'\)/);
  assert.match(source, /if\(format==='xlsx'\s*&&\s*window\.XLSX\)/);
  assert.match(source, /text\/csv;charset=utf-8/);
});

test('owner booking export buttons invoke the public export handler', () => {
  assert.match(html, /onclick="exportOwnerBookings\('xlsx'\)"/);
  assert.match(html, /onclick="exportOwnerBookings\('pdf'\)"/);
  assert.match(html, /window\.exportOwnerBookings\s*=\s*exportOwnerBookings/);
});


test('visitor pages provide a keyboard skip link to the primary content', () => {
  [html, staging].forEach((page) => {
    assert.match(page, /<a class="skip-link" href="#home" onclick="showAppPage\('home'\)">انتقل إلى بداية المحتوى<\/a>/);
    assert.match(page, /<section id="home" class="app-page active" tabindex="-1">/);
    assert.match(page, /\.skip-link:focus\s*\{/);
  });
});


test('destination carousel supports manual touch scrolling without auto-motion', () => {
  [html, staging].forEach((page) => {
    assert.match(page, /@media\(prefers-reduced-motion:reduce\),\(hover:none\)/);
    assert.match(page, /\.destination-marquee\{[^}]*overflow-x:auto/);
    assert.match(page, /\.destination-marquee-track\{animation:none;transform:none;will-change:auto\}/);
    assert.match(page, /\.destination-marquee-group\[aria-hidden="true"\]\{display:none\}/);
  });
});

test('destination carousels are named, keyboard-focusable scroll regions', () => {
  [html, staging].forEach((page) => {
    const regions = [...page.matchAll(/<div class="destination-marquee"[^>]*>/g)].map(match => match[0]);
    assert.equal(regions.length, 2);
    regions.forEach(region => {
      assert.match(region, /role="region"/);
      assert.match(region, /tabindex="0"/);
      assert.match(region, /aria-label="[^"]+"/);
    });
    assert.match(page, /\.destination-marquee:focus-visible\{outline:3px solid #c9a45c/);
  });
});


test('static destination images use lazy loading and async decoding', () => {
  [html, staging].forEach((page) => {
    const images = [...page.matchAll(/<img\b[^>]*>/gi)].map((match) => match[0]);
    assert.equal(images.length, 18);
    images.forEach((image) => {
      assert.match(image, /\bloading="lazy"/);
      assert.match(image, /\bdecoding="async"/);
      assert.match(image, /\balt="/);
    });
  });
});

 
test('visitor search and account controls have accessible names', () => {
  const controls = [
    'searchText', 'locationFilter', 'guestFilter',
    'fullName', 'phone', 'email', 'password',
    'loginEmail', 'loginPassword', 'editPhone'
  ];
  [html, staging].forEach((page) => {
    controls.forEach((id) => {
      assert.match(page, new RegExp('<(?:input|select)[^>]*id="' + id + '"[^>]*aria-label="[^"]+"'));
    });
  });
});

 
test('booking, owner upload and recovery controls have accessible names', () => {
  [
    ['newPassword', 'aria-label'],
    ['confirmNewPassword', 'aria-label'],
    ['ownerDocument', 'label'],
    ['propertyBedroomsHouse', 'aria-label'],
    ['propertyCapacityMore', 'aria-label'],
    ['propertyPhotos', 'label'],
    ['bookingCheckIn', 'label-for'],
    ['bookingCheckOut', 'label-for'],
    ['bookingGuests', 'label-for']
  ].forEach(([id, kind]) => {
    [html, staging].forEach((page) => {
      if (kind === 'label' || kind === 'label-for') {
        assert.match(page, new RegExp('<label[^>]*for="' + id + '"'));
      } else {
        assert.match(page, new RegExp('<input[^>]*id="' + id + '"[^>]*aria-label="[^"]+"'));
      }
    });
  });
});
 
test('mobile bottom navigation keeps links and notifications usable on narrow screens', () => {
  [html, staging].forEach((page) => {
    assert.match(page, /@media\(max-width:600px\)\{[\s\S]*?nav a\{[^}]*min-height:44px[^}]*white-space:normal/);
    assert.match(page, /nav a\[aria-current="page"\]\{padding:5px 2px\}/);
    assert.match(page, /nav \.notification-bell\{[^}]*width:44px[^}]*min-width:44px[^}]*min-height:44px/);
  });
});;

test('production and staging application logic stay aligned apart from Supabase project credentials', () => {
  const productionScripts = scriptBlocks(html);
  const stagingScripts = scriptBlocks(staging);
  assert.equal(productionScripts.length, 1);
  assert.equal(stagingScripts.length, 1);

  const normalizeProjectConfig = (source) => {
    assert.match(source, /^const SUPABASE_URL = '[^']+';$/m);
    assert.match(source, /^const SUPABASE_KEY = '[^']+';$/m);
    return source
      .replace(/^const SUPABASE_URL = '[^']+';$/m, "const SUPABASE_URL = '<PROJECT_URL>'")
      .replace(/^const SUPABASE_KEY = '[^']+';$/m, "const SUPABASE_KEY = '<PUBLISHABLE_KEY>'");
  };

  assert.equal(
    normalizeProjectConfig(productionScripts[0]),
    normalizeProjectConfig(stagingScripts[0]),
    'Only the Supabase project URL and publishable key may differ between site variants'
  );
});

test('every visible form control has an accessible name in production and staging', () => {
  [
    ['index.html', html],
    ['staging.html', staging]
  ].forEach(([filename, page]) => {
    const labelIds = new Set(
      [...page.matchAll(/<label\\b[^>]*\\bfor="([^"]+)"/gi)].map((match) => match[1])
    );
    const controls = [...page.matchAll(/<(input|select|textarea)\\b[^>]*>/gi)]
      .map((match) => match[0])
      .filter((tag) => !/\\btype="hidden"/i.test(tag));
    const unnamed = controls.filter((tag) => {
      if (/\\baria-label\\s*=|\\baria-labelledby\\s*=|\\btitle\\s*=/i.test(tag)) return false;
      const id = tag.match(/\\bid="([^"]+)"/i);
      return !id || !labelIds.has(id[1]);
    });
    assert.deepEqual(unnamed, [], filename + ' contains visible form controls without accessible names');
  });
});


test('visitor-facing price copy does not claim the displayed price includes platform commission', () => {
  [html, staging].forEach((page) => {
    assert.doesNotMatch(page, /شامل العمولة/);
    assert.match(page, /اختر تاريخ الوصول والمغادرة لعرض السعر الإجمالي\./);
  });
});
