const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const localeDir = path.join(__dirname, '..', 'locales');
const ar = JSON.parse(fs.readFileSync(path.join(localeDir, 'ar.json'), 'utf8'));
const fr = JSON.parse(fs.readFileSync(path.join(localeDir, 'fr.json'), 'utf8'));

function flattenKeys(value, prefix = '') {
  return Object.entries(value).flatMap(([key, entry]) => {
    const fullKey = prefix ? prefix + '.' + key : key;
    return entry !== null && typeof entry === 'object' && !Array.isArray(entry)
      ? flattenKeys(entry, fullKey)
      : [fullKey];
  }).sort();
}

test('Arabic and French dictionaries expose exactly the same keys', () => {
  assert.deepEqual(flattenKeys(ar), flattenKeys(fr));
  assert.ok(flattenKeys(ar).length >= 50, 'Expected a useful initial localization inventory');
});

test('every dictionary entry is a non-empty string', () => {
  for (const [locale, dictionary] of [['ar', ar], ['fr', fr]]) {
    for (const key of flattenKeys(dictionary)) {
      const value = dictionary[key];
      assert.equal(typeof value, 'string', locale + ': ' + key + ' must be a string');
      assert.ok(value.trim().length > 0, locale + ': ' + key + ' must not be empty');
      assert.notEqual(value, key, locale + ': ' + key + ' must not expose its key as UI text');
    }
  }
});

test('locale metadata declares the correct language and writing direction', () => {
  assert.equal(ar['meta.languageName'], 'العربية');
  assert.equal(ar['meta.direction'], 'rtl');
  assert.equal(fr['meta.languageName'], 'Français');
  assert.equal(fr['meta.direction'], 'ltr');
});

test('stable key identifiers follow the agreed namespace convention', () => {
  for (const key of flattenKeys(ar)) {
    assert.match(key, /^[a-z][a-zA-Z0-9]*(\.(?:[a-z][a-zA-Z0-9]*|[0-9]+))+$/, key);
  }
});

test('critical visitor and booking labels exist in both locales', () => {
  const required = [
    'nav.search',
    'search.checkIn',
    'search.checkOut',
    'auth.signIn',
    'owner.requestVerification',
    'booking.myBookings',
    'booking.status.pending',
    'business.directory'
  ];
  for (const key of required) {
    assert.ok(flattenKeys(ar).includes(key), 'Arabic missing ' + key);
    assert.ok(flattenKeys(fr).includes(key), 'French missing ' + key);
  }
});

test('interpolation placeholders are consistent across both locales', () => {
  for (const key of flattenKeys(ar)) {
    const placeholders = (value) => [...value.matchAll(/\\{([a-zA-Z][\\w]*)\\}/g)]
      .map((match) => match[1]).sort();
    assert.deepEqual(
      placeholders(ar[key]),
      placeholders(fr[key]),
      'Placeholder mismatch for ' + key
    );
  }
});

test('core authentication, owner and booking messages exist in both locales', () => {
  const required = [
    'message.adminDenied',
    'message.passwordUpdated',
    'message.ownerVerificationSubmitted',
    'message.ownerVerificationApproved',
    'message.ownerAcceptedPendingDeposit',
    'message.depositVerified',
    'message.cancellationRequested',
    'message.bookingRequestCreated'
  ];
  for (const key of required) {
    assert.ok(flattenKeys(ar).includes(key), 'Arabic missing ' + key);
    assert.ok(flattenKeys(fr).includes(key), 'French missing ' + key);
  }
});

test('core form, upload and administrative error messages exist in both locales', () => {
  const required = [
    'error.adminLoadPrefix',
    'error.accountLoadPrefix',
    'validation.selectDocument',
    'error.verificationSubmitPrefix',
    'error.propertyAddPrefix',
    'validation.selectAtLeastOnePhoto',
    'error.bookingApprovalPrefix',
    'error.paymentConfirmPrefix',
    'error.refundProofUploadPrefix',
    'validation.travelerAccountRequired'
  ];
  for (const key of required) {
    assert.ok(flattenKeys(ar).includes(key), 'Arabic missing ' + key);
    assert.ok(flattenKeys(fr).includes(key), 'French missing ' + key);
  }
});

test('confirmation and prompt messages exist in both locales', () => {
  const required = [
    'confirm.approveOwnerVerification',
    'confirm.rejectOwnerVerification',
    'confirm.approveOwnerBooking',
    'confirm.depositReceived',
    'confirm.publishProperty',
    'confirm.publishBusiness',
    'prompt.bookingRejectionReason',
    'prompt.receiptRejectionReason',
    'prompt.verificationNotes',
    'prompt.adminNotes'
  ];
  for (const key of required) {
    assert.ok(flattenKeys(ar).includes(key), 'Arabic missing ' + key);
    assert.ok(flattenKeys(fr).includes(key), 'French missing ' + key);
  }
});

test('notifications, owner workspace and cancellation policy copy exist in both locales', () => {
  const required = [
    'notifications.empty',
    'owner.noProperties',
    'property.maxPhotosReached',
    'cancellation.mandatoryRefundPolicy',
    'cancellation.ownerCancelRefundPolicy',
    'cancellation.platformPaymentNotice',
    'cancellation.confirmTravelerReceived',
    'booking.confirmPayment'
  ];
  for (const key of required) {
    assert.ok(flattenKeys(ar).includes(key), 'Arabic missing ' + key);
    assert.ok(flattenKeys(fr).includes(key), 'French missing ' + key);
  }
});

test('booking, property and cancellation workspace labels exist in both locales', () => {
  const required = [
    'booking.noRequests',
    'booking.paymentStatusLabel',
    'cancellation.ownerCancellationRuleDetailed',
    'cancellation.refundExecutionStatus',
    'booking.firstNightDeposit',
    'search.commissionPriceDatesInfo',
    'property.openGoogleMaps',
    'validation.checkoutAfterCheckin',
    'validation.guestCountExceedsCapacity'
  ];
  for (const key of required) {
    assert.ok(flattenKeys(ar).includes(key), 'Arabic missing ' + key);
    assert.ok(flattenKeys(fr).includes(key), 'French missing ' + key);
  }
});

test('local-business directory and submission messages exist in both locales', () => {
  const required = [
    'activity.directoryLoading',
    'activity.directoryApprovedEmpty',
    'error.activityRequestsUnauthorized',
    'activity.noneSubmitted',
    'validation.activityRequiredFields',
    'validation.activityMaxPhotos',
    'message.activitySubmitted',
    'error.activitySubmitPrefix'
  ];
  for (const key of required) {
    assert.ok(flattenKeys(ar).includes(key), 'Arabic missing ' + key);
    assert.ok(flattenKeys(fr).includes(key), 'French missing ' + key);
  }
});

test('search area selectors and empty-state messages exist in both locales', () => {
  const required = [
    'search.selectArea',
    'search.allAreas',
    'error.propertiesLoadMessage',
    'booking.noBookingsWithinCategory'
  ];
  for (const key of required) {
    assert.ok(flattenKeys(ar).includes(key), 'Arabic missing ' + key);
    assert.ok(flattenKeys(fr).includes(key), 'French missing ' + key);
  }
});

test('owner export permissions, photo guidance and common action errors exist in both locales', () => {
  const required = [
    'message.registeredOwnerOnlyExport',
    'message.ownerBookingDownloadPermission',
    'owner.photosHelp',
    'validation.photoFormatAndSize',
    'validation.exportFormatUnsupported',
    'error.unauthorizedAction',
    'error.actionExecutionPrefix'
  ];
  for (const key of required) {
    assert.ok(flattenKeys(ar).includes(key), 'Arabic missing ' + key);
    assert.ok(flattenKeys(fr).includes(key), 'French missing ' + key);
  }
});

test('public destinations, guest filters and owner guidance exist in both locales', () => {
  const required = [
    'home.browseIntro',
    'destination.ouledBounarDescription',
    'home.safetyGuidance',
    'search.guests.minimum',
    'calendar.status.available',
    'auth.role.traveler',
    'owner.verificationUploadIntro',
    'property.amenitiesHint',
    'owner.bookingExportHint',
    'business.directoryIntro'
  ];
  for (const key of required) {
    assert.ok(flattenKeys(ar).includes(key), 'Arabic missing ' + key);
    assert.ok(flattenKeys(fr).includes(key), 'French missing ' + key);
  }
});

test('activity categories and administration dashboard labels exist in both locales', () => {
  const required = [
    'activity.type.restaurant',
    'activity.type.fastFood',
    'activity.photoUploadGuidance',
    'admin.metric.totalBookings',
    'admin.status.awaitingApproval',
    'admin.cancellationRequestsHeading',
    'admin.businessRequestsReviewHint',
    'contact.facebookVisit'
  ];
  for (const key of required) {
    assert.ok(flattenKeys(ar).includes(key), 'Arabic missing ' + key);
    assert.ok(flattenKeys(fr).includes(key), 'French missing ' + key);
  }
});

test('placeholder, title, accessible-name and alternative-text keys exist in both locales', () => {
  const required = [
    'placeholder.searchLocation',
    'placeholder.propertyDescription',
    'placeholder.businessServices',
    'title.notifications',
    'aria.mainNavigation',
    'aria.featuredProperties',
    'aria.viewImageFullSize',
    'alt.illustrativeSeaWaves',
    'alt.greatRiverNearElMilia',
    'alt.propertyImageFullSize'
  ];
  for (const key of required) {
    assert.ok(flattenKeys(ar).includes(key), 'Arabic missing ' + key);
    assert.ok(flattenKeys(fr).includes(key), 'French missing ' + key);
  }
});

test('staging-only password and safety labels exist in both locales', () => {
  const required = [
    'staging.banner',
    'auth.changePasswordTitle',
    'auth.passwordChangeSecurityNote',
    'auth.sendVerificationCode',
    'auth.emailVerificationCode',
    'property.saveDraft',
    'placeholder.searchMinPrice',
    'placeholder.verificationCode',
    'aria.searchMinPrice'
  ];
  for (const key of required) {
    assert.ok(flattenKeys(ar).includes(key), 'Arabic missing ' + key);
    assert.ok(flattenKeys(fr).includes(key), 'French missing ' + key);
  }
});
