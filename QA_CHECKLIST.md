# SkinSight Core-Journey QA Checklist

- [ ] Open the deployed app and confirm the sticky `My Routine Shelf` header is visible on every page.
- [ ] Add a product to favorites and confirm the shelf counter increases without refreshing.
- [ ] Refresh the browser and confirm the profile and shelf selections remain available.
- [ ] Open a product card and confirm the packaging photo, routine step, and INCI verification badge.
- [ ] Check the Retinol 0.5% serum and AHA cleanser pair; confirm a high-risk conflict is shown.
- [ ] Confirm `Science-Matched (Unsponsored)` alternatives appear only when verified as non-clashing.
- [ ] Run a product with no catalog ingredients and confirm the app says ingredients are unavailable rather than Safe.
- [ ] Confirm no false-safe classification appears in the 100-case automated safety run.
- [ ] Confirm search, shelf, compatibility, and swap events are stored locally for telemetry export.
