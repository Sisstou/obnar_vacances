# OBNAR VACANCES Mobile — Internal QA Checklist

This checklist is for controlled, internal testing of the Android application. It is not a production-release approval.

## 1. Test environment and data safety

- [ ] Confirm the installed build is identified as an internal test build.
- [ ] Use only designated test accounts and test devices.
- [ ] Confirm the app is connected only to the approved staging configuration.
- [ ] Treat every existing staging property and booking as test data.
- [ ] Do not create, edit, cancel, or delete real customer records.
- [ ] Do not enter real identity documents, private addresses, or sensitive personal information.
- [ ] Confirm no service-role key, database password, or server secret is bundled in the app.

## 2. Installation and startup

- [ ] Install the APK on a supported Android test device.
- [ ] Confirm installation completes without package/signature errors.
- [ ] Launch the app and confirm there is no startup crash.
- [ ] Background and resume the app; confirm it returns to a usable state.
- [ ] Check behavior on a narrow phone display and with the system font enlarged.
- [ ] Confirm the app does not display staging properties as real or publicly bookable stays.

## 3. Arabic and French presentation

- [ ] Open the app in Arabic and inspect the visible navigation and labels.
- [ ] Switch to French and confirm the visible labels change consistently.
- [ ] Switch back to Arabic and confirm the language remains consistent across the current screen.
- [ ] Check text clipping, overlap, alignment, and scrolling on small screens.
- [ ] Verify numbers, dates, and currency labels remain understandable in both languages.
- [ ] Treat any RTL issue as a defect to reproduce and diagnose; do not apply arbitrary alignment overrides.

## 4. Navigation and guest-first behavior

- [ ] Open each currently implemented main navigation destination.
- [ ] Confirm guest-facing informational screens can be viewed without signing in where intended.
- [ ] Confirm unavailable or unimplemented features are not presented as completed workflows.
- [ ] Confirm empty, loading, and error states are understandable and do not expose internal technical details.

## 5. Authentication — test accounts only

Perform these checks only when a designated staging test account and the required callback configuration are available.

- [ ] Verify sign-in with a designated test account.
- [ ] Verify an incorrect test password produces a safe, understandable error.
- [ ] Verify sign-out returns the app to the expected unauthenticated state.
- [ ] Verify email-confirmation callback handling using a test account only.
- [ ] Confirm one account cannot see another account's private profile information.
- [ ] Never use a real user's credentials or request their password during testing.

## 6. Stay selection and price preview

Perform these checks only on screens and components that are actually present in the tested build.

- [ ] Confirm invalid calendar dates are rejected or clearly flagged.
- [ ] Confirm departure must be later than arrival.
- [ ] Confirm guest count cannot be reduced below its configured minimum or increased above its configured maximum.
- [ ] Confirm the displayed night count matches valid date ranges.
- [ ] Confirm the price preview labels accommodation subtotal and any additional deposit distinctly.
- [ ] Confirm the preview clearly states that the app does not collect payment.
- [ ] Do not treat a selected date range as confirmed availability.
- [ ] Do not submit real booking requests or perform payment actions.

## 7. Accessibility and usability

- [ ] Enable Android TalkBack and navigate the currently implemented screens.
- [ ] Confirm interactive controls have meaningful accessible names and roles.
- [ ] Confirm status changes and validation errors are announced where appropriate.
- [ ] Confirm focus order follows the visual and task order.
- [ ] Confirm touch targets are usable and controls are not obscured by the keyboard.
- [ ] Confirm important content remains available when display text is enlarged.

## 8. Owner and administrator screens

Only test these screens with explicitly designated test identities and approved test data.

- [ ] Confirm owner verification and listing states are clearly identified as test or unverified where applicable.
- [ ] Confirm a presentation-only status card cannot itself publish a listing.
- [ ] Confirm administrator-only screens are not reachable by an ordinary guest or owner.
- [ ] Confirm untrusted booking/profile data is not presented as verified.
- [ ] Do not alter roles, permissions, account records, or backend policies as part of UI testing.

## 9. Defect reporting

For each defect, record:

- Build identifier or commit SHA.
- Device model and Android version.
- App language and screen.
- Exact steps to reproduce.
- Expected behavior and actual behavior.
- Screenshot or screen recording with personal data removed.
- Whether the defect is reproducible.

Do not include passwords, access tokens, private identity documents, or real booking details in defect reports.

## 10. What this checklist does not authorize

Passing this checklist does not authorize:

- Merging any pull request.
- Publishing the app or uploading it to a public store.
- Connecting the app to production data.
- Enabling real bookings, payment collection, or money transfers.
- Changing booking, cancellation, deposit, or commission rules.
- Changing Supabase Auth, RLS, Storage, database schema, or security configuration.

Any public release or sensitive backend/business change requires separate explicit approval.
