# Common translation pass

Prompt for the one-off chat that builds the `common` namespace for `apps/admin`, English only. It runs once, before any feature pass. Start the chat with:

> Follow `docs/i18n/common-pass.md`.

---

You are building the shared vocabulary that every feature pass will reuse. Read `docs/i18n/conventions.md` first and apply it throughout, especially the _`common` membership rule_. It is the single source of truth for namespaces, key naming and interpolation.

You have two jobs: **find** the shared vocabulary across the whole app, and **translate the shared code** that belongs to no single feature. Feature folders stay untouched: their own passes will swap in your keys later.

## Steps

1. **Sweep.** Search all of `apps/admin/src` for user-visible strings in shared roles: button and menu labels, dialog titles and footers, confirm/delete wording, toast messages, empty/loading/error states, pagination and table toolbar text, form validation messages, and `sr-only`/`aria-label` text. Use searches rather than reading every file in depth. Done when each role above has been searched across the whole of `src`, not just the folders you expected.

2. **Group candidates.** Collect what you found into one list of meanings. Each entry gives the meaning, every literal variant ("Close" / "Dismiss"), and the features where it appears. Apply the membership rule: keep entries that appear in at least two features, or in shared code (step 4). Drop the rest; they belong to their feature.

3. **Write `public/locales/en/common.json`**, grouped by the conventions' `common` table. Where variants differ only in wording, pick the most common wording for the value. If the candidates call for a group the table lacks, add the group to the table in `conventions.md` (keep it the single source of truth) rather than inventing it only in the JSON.

4. **Translate shared code.** Shared code is anything outside `src/features/` that is rendered by more than one feature or by the app layout. Start from `components/ui`, `components/tanstack-table`, `components/Navbar`, `components/custom` and `components/helpers`, then check imports to confirm. Single-screen folders (`components/SignIn`, `components/Users`, …) are not shared; they get feature passes. In shared code, replace every string with `common` keys, or `sidebar` keys for navigation and sidebar text, following _Using keys in components_. Done when a search of those folders for quoted English words and JSX text finds only untranslatable values.

5. **Verify.** Run `bun run type-check` in `apps/admin`. The project already has type errors elsewhere, so the bar is: **no error in any file you touched**.

## Summary to return

- The final group list of `common.json` with a key count per group.
- Shared files changed, and any shared strings left as-is, with the reason.
- **Near-misses**: strings you kept out of `common` that looked shared (the same text with different meanings, or present in only one feature), so feature passes do not re-propose them blindly.
- Any change you made to `conventions.md`.

After this chat, `common.json` is _frozen_ and the feature passes (`docs/i18n/feature-pass.md`) can run, in parallel if you like.
