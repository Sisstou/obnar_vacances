# Localization policy review blockers

**Status:** Do not wire these strings into the live UI until the project owner confirms the authoritative cancellation rule.

## Confirmed project rule
The documented OBNAR VACANCES rule says an owner may cancel a confirmed booking only if the same period has been re-rented. This is a business-rule constraint and must not be changed by a localization task.

## Conflicting existing source and dictionary copy
The following existing Arabic/French dictionary entries state that a full deposit refund is required when the owner cancels after confirmed payment and a positive deposit, even when no replacement booking exists:

- `cancellation.ownerCancelRefundPolicy`
- `cancellation.ownerCancellationRuleDetailed`

The corresponding production source assigns equivalent wording to the owner-cancellation refund notice and the traveler-facing cancellation status.

## Required handling
- Keep these entries out of any runtime localization integration until the project owner confirms the intended rule.
- Do not silently rewrite these strings to match either interpretation.
- Do not change cancellation state transitions, refund eligibility, deposit handling, booking availability, or backend authorization.
- If the owner confirms that re-rental is mandatory, revise the Arabic and French copy together and add regression tests before runtime integration.
- If the owner confirms a different rule, treat that as an explicit business-rule change requiring separate approval and implementation review.

This blocker does not prevent continued translation inventory work on unrelated public, account, property, search, activity-directory, and administrative copy.
