# Feature translation pass

Prompt for one chat translating one feature of `apps/admin` into i18n keys, English only. Start the chat with:

> Follow `docs/i18n/feature-pass.md` for the feature at `apps/admin/src/features/<name>`.

---

You are extracting every user-visible string in **one feature** into i18n keys. Read `docs/i18n/conventions.md` first and apply it throughout; it is the single source of truth for namespaces, key naming, `common`, and interpolation. Also read `apps/admin/public/locales/en/common.json`: it is _frozen_, so you reuse its keys and never edit it.

Your scope is the feature folder you were given. Shared code outside it (`components/ui`, `components/tanstack-table`, `components/Navbar`, other features) is out of scope even when this feature renders it.

## Steps

1. **Inventory.** List every file in the feature folder and every user-visible string in each: JSX text, `placeholder`, `title`, `aria-label`, `alt`, `tooltip`, toast messages, zod/validation messages, table column headers, empty and error states, dialog titles and descriptions, and enum labels. Done when every file in the folder has been opened and appears in the list, including files with zero strings.

2. **Classify** each string as one of:
   - an existing `common` key → reuse it;
   - a shared string `common` lacks → feature key now, plus a **proposal** (step 6);
   - feature-specific → feature key.

3. **Register the namespace** with the three edits in the conventions' _Namespaces_ section. Done when the import, the `ns` entry and both JSON files exist.

4. **Write `en/<feature>.json`** with every feature key, the English values copied exactly as the UI shows them today.

5. **Replace the strings in the components**, file by file, following _Using keys in components_ and _Dynamic text_ in the conventions. Done when a search of the feature folder for quoted English words and JSX text finds only untranslatable values (see _What stays untranslated_).

6. **Verify.** Run `bun run type-check` in `apps/admin`. The project already has type errors outside this feature, so the bar is: **no error in any file you touched**. A key typed wrong shows up as an error here.

## Summary to return

- Namespace created and files changed.
- **Proposed `common` keys**: a table of key, English text, and the files using it.
- Anything left untranslated on purpose, with the reason.
- Strings you could not translate cleanly (built from concatenation you could not untangle, computed outside React, etc.), with file and line.
