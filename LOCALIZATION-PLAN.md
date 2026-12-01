# Website Arabic/French Localization Plan

**Status:** Analysis only — no runtime or data changes  
**Prepared:** 2026-11-30  
**Repository:** Sisstou/obnar_vacances  
**Reference implementation inspected:** site/a11y-skip-navigation-20261128 at 1ceaa711218c439586f20d4a622ea7c3b386f8e3

## 1. Current-state audit

The production page (index.html) and staging page (staging.html) currently have the same user-interface structure:

- Both declare the document language as Arabic and use an RTL layout.
- Both expose eight top-level application sections: home, search, propertyDetail, account, localBusinessAdvertising, verificationCenter, adminDashboard, and contact.
- The inspected source contains 63 heading elements and a large inline application script (approximately 160 KB).
- The main application code contains many Arabic user-facing messages generated dynamically, not only static HTML labels.
- There are 88 inline onclick attributes in the inspected page, so a broad DOM rewrite or automated string replacement would be high-risk.
- French support is partial at the data-field level: property title/description, amenity names and some location names have French database fields. This is not a complete French interface.
- Production and Staging are intentionally mirrored, apart from environment-specific Supabase configuration. Any localization implementation must preserve this parity.

## 2. Target architecture

Implement localization incrementally, without changing business rules or backend contracts.

1. **Locale dictionaries:** maintain a single reviewed Arabic and French dictionary module with stable keys, e.g. nav.search, auth.signIn, booking.checkIn, and status.pending.
2. **Translation function:** expose a small t(key, params?) function with deterministic fallback to Arabic when a French key is missing. Missing keys should be reported in development/tests, not silently rendered as raw keys.
3. **Document language and direction:** Arabic uses lang=ar and dir=rtl; French uses lang=fr and dir=ltr. Update both attributes whenever the locale changes.
4. **Static content:** progressively mark visible text, placeholders, titles, accessible names and image alternatives with translation keys. Avoid translating user-entered content.
5. **Dynamic content:** replace hard-coded UI messages in rendering and status functions with dictionary lookups. Keep database values and status codes unchanged.
6. **Locale selection:** add a small accessible language control only after dictionary coverage and regression tests are in place. Default to Arabic; persist only the user's display-language preference locally.
7. **Database-backed content:** prefer existing Arabic/French fields where they already exist, with an Arabic fallback. Do not add columns or alter Supabase schemas as part of frontend localization.

## 3. Recommended implementation phases

### Phase A — inventory and dictionary foundation
- Extract all user-visible static strings and dynamic status/error/success messages.
- Group keys by feature: navigation, public home, search, property details, authentication, owner verification, property management, bookings, local business directory, admin, and contact.
- Add the shared dictionary module and unit tests for key completeness.
- Do not change the visible interface in this phase.

### Phase B — public visitor experience
- Translate navigation, home, destination cards, search filters, property cards/details, and local business directory.
- Verify correct RTL/LTR layout, text wrapping, numeric/date formatting and keyboard focus.
- Keep the public browsing experience available without sign-in.

### Phase C — account and owner workflows
- Translate sign-in/sign-up, password recovery, owner verification, property submission and image management.
- Translate all validation, loading, empty, success and failure messages.
- Preserve existing authorization checks and state transitions exactly.

### Phase D — booking and administration
- Translate booking dates, availability, booking status, notifications, owner booking views and admin labels.
- Do not alter booking lifecycle, payment handling, commission calculations, cancellation rules, or role permissions.
- Treat database status values and RPC names as identifiers, never as translatable strings.

### Phase E — release verification
- Run the same UI and regression suite against Production and Staging.
- Add checks for dictionary parity, no missing keys, correct document language/direction, accessible language-control naming, and production/staging application-logic parity.
- Conduct manual visual checks in Arabic RTL and French LTR at narrow mobile and desktop widths.
- Keep deployment and merge decisions separate; no public release without explicit approval.

## 4. Required regression safeguards

- Every dictionary key used by the UI must exist in both locales, unless an explicit Arabic fallback is documented.
- No visible UI should expose internal translation keys.
- Every dynamic message path must use the translation function, including validation and error states.
- Language switching must not reset forms, alter selected property/booking state, or trigger network writes.
- Switching language must not change data values, role checks, RLS behavior, RPC calls, booking status transitions, price calculations or commission logic.
- Production and Staging must use the same UI dictionary and application logic; only environment-specific configuration may differ.
- Add tests for accessible names after translation, including translated labels and aria-label values.

## 5. Explicit exclusions

This plan does not authorize or require:
- Supabase, PostgreSQL, Auth, RLS, Storage, Edge Function or schema changes.
- Changes to booking, deposit, cancellation, commission or payment rules.
- Changes to admin authorization or role permissions.
- Android changes or edits to mobile/App.tsx.
- Public deployment, release, pull-request merge or real-data testing.

## 6. Next safe engineering task

After review of this plan, implement Phase A only on a dedicated localization branch: add the two locale dictionaries and isolated tests, with no changes to index.html, staging.html, Supabase, or runtime behavior until the dictionary inventory is reviewed.
