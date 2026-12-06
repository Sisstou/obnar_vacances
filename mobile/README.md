# OBNAR VACANCES — Mobile app

This is the separate Android/iOS application. The existing GitHub Pages website is not replaced or modified by this folder.

## Stack

- Expo SDK 58 / React Native 0.88 / TypeScript.
- Supabase Auth and the existing OBNAR VACANCES Supabase project.
- Arabic (RTL) and French interface.
- No paid app-builder subscription is required for local development.

## Local setup

1. Install Node.js 22.13 or newer and npm.
2. From this directory, install dependencies: `npm install`.
3. Copy `.env.example` to `.env`.
4. Set the existing Supabase staging project URL and its public publishable key in `.env`.
5. In Supabase Auth URL Configuration, add `dz.obnarvacances.app://auth/callback` to the allowed redirect URLs before testing email confirmation.
6. Start the development server with `npm start`, then open the project with Expo Go or a development build.

Only the public Supabase publishable key belongs in the mobile app. Never add a `service_role` key, database password, or server secret.

## Validation before submitting changes

Run these checks from the `mobile/` directory:

- `npm test` — executes the Node.js unit tests in `tests/*.test.mjs`.
- `npm run typecheck` — runs the TypeScript compiler without emitting files.

The GitHub Actions workflow **Mobile component checks** runs dependency installation, unit tests, and TypeScript typechecking for mobile changes on pull requests and pushes to `mobile-app`. A successful local run does not replace checking the corresponding GitHub Actions result.

## Android internal-test build

The **Build Android internal-test APK** workflow is restricted to the `mobile-app` branch. It requires the public Supabase project URL and publishable key to be configured as repository Actions variables or secrets:

- `EXPO_PUBLIC_SUPABASE_URL`
- `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

The workflow creates an installable release APK and stores it as a GitHub Actions artifact for seven days. This artifact is for internal testing only; it is not a public release and must not be distributed as an approved production build. Do not run the workflow from a feature branch.

## Current milestone

- Native app shell for Android and iOS.
- Arabic/French language switch.
- Main navigation for discovery, booking follow-up, and account.
- Supabase email/password sign-in and sign-up foundation, including native email-confirmation callback handling.
- Guest-first browsing: viewing stays does not require an account.

## Staging data classification

The user confirmed that **all property listings currently present in the staging environment are test data**. They must never be presented as real or publicly bookable accommodation in the mobile app. Keep staging catalogue output hidden from guest discovery until a separately approved production catalogue/source is configured and verified. Do not delete or modify the staging test records.

## Read-only backend review

The staging database schema and RLS policies were inspected without changing the database:

- Anonymous and authenticated users can read approved properties, their public images and amenities; locations and amenities are publicly readable.
- The `properties` table currently has no `is_test` marker, while `bookings` does. Therefore the mobile app must not blindly display every approved staging property until test listings are identified and safely excluded.
- Booking, guest-access, cancellation, deposit, and commission flows must follow the approved policy documents. The mobile app must not add in-app payment collection.

## Not implemented yet

- Reading approved properties and availability from Supabase.
- Property details, booking requests, guest booking credentials, owner dashboard, and admin tools.
- Push notifications, payment processing, and store submission.

These will be added only after checking the existing database schema, RLS policies, and the already approved booking/deposit/commission rules. The app does not collect payments.

## Project boundaries

- Work on branch `mobile-app`; do not merge to `main` without explicit approval.
- Do not run migrations or alter Supabase policies as part of the mobile UI work.
- Existing test bookings are not real customer bookings and must not be changed or deleted.
