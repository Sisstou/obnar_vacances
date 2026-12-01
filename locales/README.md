# Locale dictionaries — Phase A seed

This directory contains the initial reviewed Arabic/French key set for the future website localization work.

- ar.json: Arabic source language (RTL).
- fr.json: French translation (LTR).
- Both files are data only. They are not loaded by index.html or staging.html in this phase.
- The current starter dictionaries contain 679 matching keys, including the extracted static headings, form labels and button captions. Dynamic UI messages are still being inventoried and translated in contextual batches. One additional key now covers the neutral total-price calculation hint; the retired commission-inclusive wording was removed from both production and staging source.
- This is a starter inventory, not a claim that every visible string or dynamic message has been catalogued.
- Add keys in both files together. Keep identifiers stable and never translate database enum values, RPC names, role identifiers, or user-entered content.

No language switcher, persistence, runtime integration, backend change, or business-rule change is included.
