# Locale dictionaries — Phase A seed

This directory contains the first reviewed Arabic/French key set for the future website localization work.

- ar.json: Arabic source language (RTL).
- fr.json: French translation (LTR).
- Both files are data only. They are not loaded by index.html or staging.html in this phase.
- The current key set covers common navigation, public discovery, search, property details, account, owner, booking and local-business labels.
- This is a starter inventory, not a claim that every visible string or dynamic message has been catalogued.
- Add keys in both files together. Keep identifiers stable and never translate database enum values, RPC names, role identifiers, or user-entered content.

No language switcher, persistence, runtime integration, backend change, or business-rule change is included.
