# OBNAR VACANCES — Website Readiness Audit

**Date:** 2026-12-06  
**Base:** `main` at `6dd81ba19f76d9f064c8519a7c6f1b21286a6fbe`  
**Scope:** Read-only review of website source, regression coverage, and open website/security proposals.  
**Execution boundary:** No production deployment, merge, Supabase change, database change, financial-rule change, or live-data operation.

## Executive assessment

The website has a substantial Arabic RTL visitor experience, accommodation search and detail views, image galleries, owner/admin areas, notifications, and a sand-gold visual identity. The current review does not establish that the website is launch-ready. The main release blockers are deployment governance, unresolved cancellation-policy wording, incomplete French runtime localization, and the lack of current browser/device and assistive-technology evidence.

## Findings

### 1. Public deployment is still automatic on main

The current `.github/workflows/static.yml` deploy job runs after a successful `push` to `main` and on `workflow_dispatch`. Manual dispatch has no explicit confirmation input. The workflow also grants `pages: write` and `id-token: write` at workflow scope rather than only on the deploy job.

**Risk:** A routine merge or push to `main` can publish the website. This is incompatible with the current no-public-launch boundary unless each change is intentionally approved for release.

**Routing:** PR #43 contains the stronger explicit-confirmation and main-ref gate proposal, but it is security-owned and remains Draft. PR #47 narrows deployment to main and scopes permissions to the deploy job, but still permits automatic deployment on main pushes and has no explicit confirmation input. These proposals overlap in `.github/workflows/static.yml`; they must be reconciled by the security owner. Do not merge either independently.

### 2. Cancellation-policy conflict blocks related UI copy

The current `tests/platform-regression.test.cjs` asserts that owner cancellation with a confirmed payment and positive deposit requires a full deposit refund. It also asserts that the source must not state that the same property and dates need to be re-rented.

The project localization review in PR #40 documents a different project rule: owner cancellation is permitted only if the same period has been re-rented. This is a business-policy conflict, not a translation defect.

**Action:** Preserve both statements as an unresolved policy discrepancy. Do not edit the rule, test, booking workflow, or guest-facing cancellation copy until the project owner explicitly confirms the authoritative rule.

### 3. Arabic is the current document/runtime baseline; French runtime coverage is incomplete

The inspected `index.html` declares `lang="ar"` and `dir="rtl"`. PR #32 explicitly reports that full French UI localization is incomplete. PR #40 introduces Arabic/French dictionaries and helper tests, but its own plan says not to wire dictionary strings into the live UI until source/message inventory and translation review are complete.

**Action:** Continue localization inventory and test preparation on isolated branches. Do not claim the site is bilingual until all user-visible static and dynamic strings, validation messages, notifications, booking/owner/admin screens, and directionality are covered and tested.

### 4. Current platform regression suite is narrow

The current `tests/platform-regression.test.cjs` reads only `index.html`. It contains ten tests covering inline-script syntax, supported signup account types, main-admin RPC gating, test-booking separation, cancellation wording, mandatory mismatch refunds, server-side traveler RPCs, approved business visibility, and owner-scoped booking exports.

It does not currently provide direct coverage for `staging.html`, production/staging application-script parity, full localization coverage, keyboard traversal, screen-reader semantics, or visual rendering at common mobile widths.

PR #32 adds accessibility/mobile improvements and expands regression assertions, but it remains Draft. Its PR description says no browser-based visual or assistive-technology test is claimed.

**Action:** Review PR #32 as a candidate, verify its latest diff and CI, and add browser/device validation before calling accessibility complete. Keep the current sand-gold identity.

### 5. No current browser/device acceptance evidence was found in the reviewed materials

Source-level checks and Node regression tests do not prove the site renders correctly on physical Android devices, small screens, keyboard-only navigation, or screen readers.

**Action:** Maintain a manual acceptance checklist for:
- Android narrow viewport and tablet/desktop layout
- Arabic RTL alignment and mixed Arabic/numeric values
- Navigation, search, property details, image gallery and modal close behavior
- Login, password recovery, owner forms, and admin navigation
- Keyboard focus visibility and screen-reader names
- Loading, empty, error, and no-image states

## Prioritized work plan

| Priority | Work item | Owner boundary | Status |
|---|---|---|---|
| P0 | Reconcile and gate GitHub Pages deployment workflow | Security owner | Blocked; PR #43/#47 overlap |
| P0 | Confirm authoritative owner-cancellation rule | Project owner | Blocked; business-policy decision |
| P1 | Review PR #32 accessibility/mobile changes and latest CI | Website development | Source review completed; physical-device QA still pending |
| P1 | Complete Arabic/French message inventory and runtime integration plan | Website development | Partial: 679 matching keys and placeholder parity; runtime integration not done; cancellation copy quarantined |
| P1 | Add staging parity and localization regression coverage | Website development, coordinated with security workflow owner | Expanded in PR #40; E2E and corrected accessibility regression checks passed |
| P2 | Perform physical-device, keyboard and screen-reader acceptance checks | Website QA | Pending |
| P2 | Reassess SEO metadata, image loading, error/empty states and performance after P0/P1 | Website development | Pending |

## Changes made during this audit

- No application source files changed.
- No workflow or security files changed.
- No Supabase, database, Auth, RLS, Storage, secrets, booking, commission, or payment settings changed.
- No deployment or PR merge performed.
- This report is committed on an isolated review branch only.

## Follow-up verification — 2026-12-06

### Staging end-to-end workflow

GitHub Actions run **47667949402** completed with conclusion **success**. All 13 steps in the isolated Staging job completed successfully, including booking lifecycle, property verification, property management, Storage access, and owner-verification submission JWT tests. This is staging-only evidence; it does not authorize real bookings or public launch.

### Accessibility regression test correction

PR #51 corrects over-escaped regular expressions in the accessible-form-control regression test. The corrected test now evaluates word boundaries and whitespace as intended. Its Platform regression workflow run **47667949337** passed **20/20 tests**. PR #51 remains Draft and unmerged.

### Mobile/accessibility source review

PR #32 adds a 44px minimum mobile navigation target, wrapped labels, touch-scroll behavior for destination carousels, keyboard focus treatment, a skip link, lazy image loading, and named/focusable carousel regions in both production and staging sources. These are source-level improvements only; physical Android, browser zoom, keyboard-only and screen-reader acceptance remain unverified. PR #32 remains Draft.

### Localization foundation review

The PR #40 Arabic and French dictionaries each contain **679 keys**. The key sets match exactly; no empty values or interpolation-placeholder mismatches were found. However, this is dictionary parity, not proof of complete UI coverage or a working language switch: the dictionaries and helper are not wired into the live pages. The inventory itself records additional dynamic Arabic candidates requiring contextual review.

Two blockers remain:

1. locales/POLICY-REVIEW.md identifies a conflict between cancellation copy and the documented re-rental requirement. Keep affected cancellation strings quarantined until the project owner confirms the authoritative rule.
2. PR #40 also edits .github/workflows/static.yml to add localization test steps. Because this is the deployment/security-owned workflow and overlaps security proposals, that workflow change must be reconciled with the security owner before any merge. No workflow was changed on main.

PR #40 remains Draft. No PR was merged, no production deployment occurred, and main was not modified by this follow-up.