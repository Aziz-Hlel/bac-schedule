# i18n conventions (admin app)

Reference for anyone adding translations to `apps/admin`. The setup lives in `apps/admin/src/i18n/index.ts`; translation files are fetched at runtime from `apps/admin/public/locales/{lng}/{ns}.json`.

## Namespaces

- **One namespace per feature**, named after its folder: `src/features/teachers` → `teachers.json`. A component folder outside `features/` that belongs to one screen (e.g. `components/Users`) gets its own namespace the same way.
- **`common`** holds vocabulary shared across features (see the membership rule below). It is _frozen_ during feature passes: read it, never edit it.
- **`sidebar`** holds navigation and sidebar strings.

Adding a namespace takes three edits, all required:

1. Create `public/locales/en/<ns>.json` and `public/locales/ar/<ns>.json` (the Arabic file stays `{}` until the Arabic pass).
2. Add `<ns>` to the `ns` array in `src/i18n/index.ts`.
3. Import the English file and add it to `resources` in `src/@types/i18next.d.ts`. This is what makes keys type-checked, so a mistyped key fails `type-check`.

## The `common` membership rule

A string belongs in `common` when it carries **the same meaning in at least two features**. The literal text matching is not enough, and is not required:

- "Cancel" on any dialog footer → `common:actions.cancel`.
- "Create teacher" stays in `teachers`, even though it contains "Create". It names a feature-specific action.
- "No results" in any table → `common:states.noResults`.

`common` is grouped by UI role:

| Group        | Holds                                                             |
| ------------ | ----------------------------------------------------------------- |
| `actions`    | verbs on buttons and menus: create, save, cancel, delete, close   |
| `states`     | loading, empty, error, retry                                      |
| `table`      | pagination, rows per page, search, column visibility              |
| `validation` | form errors: required, invalid email, min/max length              |
| `toast`      | generic success/failure notifications                             |
| `dialog`     | generic confirm/delete dialog wording                             |
| `errors`     | fallback API and network errors, when the server sends no message |
| `upload`     | image upload widget: labels, dropzone text, upload errors         |
| `inputs`     | built-in text of shared form inputs: phone, time, date pickers    |

When a feature needs a shared string that `common` lacks, put it in the feature namespace for now and **propose** it in your summary (key, English text, files using it). Proposals are merged into `common` later in a single reconcile step.

## Keys

- camelCase, nested by section of the screen: `teachers.table.columns.email`, `teachers.dialogs.create.title`.
- Name keys by **role**, not by their English text: `dialogs.delete.description`, not `areYouSureYouWantToDelete`.
- Values are plain English sentences as the UI shows them today. Keep the existing wording; fixing copy is a separate task.

## Using keys in components

```tsx
const { t } = useTranslation(['teachers', 'common']); // feature first, then common

t('table.columns.email'); // feature key: no prefix
t('common:actions.cancel'); // common key: `common:` prefix
```

Outside React (zod schemas, toast helpers, column defs built at module level) use `i18n.t('teachers:…')` from `@/i18n`, or move the definition into a hook or function so it runs at render time. The second is preferred, because a module-level string is computed once and never re-renders on language change.

## Dynamic text

- **Interpolate.** Never concatenate: `"deleteConfirm": "Delete {{name}}?"` with `t('deleteConfirm', { name })`.
- **Plurals** use i18next suffixes: `"total": "{{count}} teacher"`, `"total_other": "{{count}} teachers"`, called as `t('total', { count })`. Arabic needs more forms (`_zero`, `_one`, `_two`, `_few`, `_many`, `_other`); that is the Arabic pass's job, so write only the English forms.
- **Markup inside a sentence** (a link or bold word mid-text) uses `<Trans>` from `react-i18next`.

## What stays untranslated

Data from the API (names, emails, user-entered text), enum values sent to the backend, `console` and logger messages, URLs, CSS class names, and test IDs. Translate the **label** shown for an enum, never the enum value itself; the `src/EnumTextMapping/` files are the place where those labels become keys.

## RTL

Direction follows the language automatically through `useLanguage()` (`src/hooks/use-language.ts`), which also exposes `dir` and `isArabic` for components that need them. Prefer logical Tailwind classes (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`) over `ml-*` / `mr-*` / `left-*` / `text-left` in code you touch, so layouts flip in Arabic.
