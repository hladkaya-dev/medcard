# Medcard

A home medical record, a web app for the phone. Plan and iterations: [docs/plan.md](docs/plan.md).

## Essentials

- The repository is public. Never add real medical or personal data, keys or passwords.
  Use made-up examples only ("dr Jan Wzorowy").
- Everything in the repository is in English: code, comments, docs, test names, commit messages,
  branch names, pull request titles and descriptions. The only exceptions are the interface text in
  `src/shared/i18n/messages/be.ts` and `pl.ts`, and the languages' own names in `src/shared/config/languages.ts`.
- Talk to the project owner in Russian. The owner is a front-end developer: do not explain common
  front-end terms, but do explain architecture choices and ways of working with Claude.
- Name branches by type and a short description: `feature/doctors-list`, `fix/bottom-nav-inset`,
  `docs/mockups`, `chore/prettier` (settings and dependencies).
- Work on the current iteration only. Suggest ideas in words; do not add them to the code without agreement.
- Before a pull request, run `npm run format`, then `npm run check`: formatting, linter,
  types, build and server tests.
- Write pull request descriptions by `.github/pull_request_template.md`, clear at a glance: short points,
  no dense paragraphs. Delete sections that have nothing to say. GitHub fills the template in only on the
  website, so when creating a pull request another way, follow it yourself.

## Architecture: light FSD

The code in `src` is split into layers. A layer imports only from the layers below it:

| Layer      | Contents                                                                         |
| ---------- | -------------------------------------------------------------------------------- |
| `app`      | Entry point, routes, shared frame, styles                                        |
| `pages`    | Whole screens                                                                    |
| `features` | User actions, such as switching the language                                     |
| `entities` | Domain concepts: doctor, visit. The data and its rules                           |
| `shared`   | Code that knows nothing about the domain: buttons, translations, server requests |

- Slices within `pages`, `features` and `entities` do not import each other.
- A slice is used only through its `index.ts`: `@/features/switch-language`.
- Use relative paths within a slice and `@/` between slices.
- `eslint/fsd-imports.js` enforces these rules. Do not disable them; move the code to the right layer.
- Do not add a `widgets` layer until it is needed.

## Code style

- Prettier formats the code (`.prettierrc.json`): no semicolons, single quotes, lines up to 100 characters.
  Run `npm run format` instead of formatting by hand.
- Constants with fixed values (primitives, lists, lookup tables) are in `UPPER_SNAKE_CASE`: `NAV_SECTIONS`.
  Constants that describe the whole app live in `src/shared/config`. A constant used in one place stays
  next to its code.
- Components and types are in `PascalCase`, functions and variables in `camelCase`, hooks start with `use`.
- Files and folders are in `kebab-case`: `language-switch.tsx`.
- Types shared by several files of a module live in its `types.ts`. A type used in one file, such as component
  props, stays in that file.
- Use named exports and `type` rather than `interface`.
- Comments explain why, not what.

## Data

- Screens never access the database directly. `entities` defines the storage interface (port), and its
  implementation (adapter) calls the server through `src/shared/api`. The source of the data can then
  change without touching the screens.
- There is no database on the phone: the data lives on the server. Do not add IndexedDB.
- The server lives in `server/`, see [docs/server.md](docs/server.md). The database connection string
  is a secret: it belongs only in `server/.env`, which git ignores, and in the settings of the service on Render.
- The owner writes the server's routes to practise Node.js. Prepare the base, give tasks
  and hints in the chat, and review; do not write the solution unless asked.
- The chosen language is kept in `localStorage`: it is a setting, not medical record data.

## Languages

- The app is in Belarusian, Polish and English. All visible text, `aria-label` included, goes through
  `t()` from `@/shared/i18n`.
- Add a new key to `messages/en.ts` first, then to `pl.ts` and `be.ts`: a missing translation
  fails the type check.
- The user's own entries are not translated.

## Look

- The "Soft" style: light and minimal. Use only the color variables from `src/app/styles.css`.
- shadcn/ui components live in `src/shared/ui`, configured in `components.json`.
- Touch targets are at least 44 px. Check screens at 390 px wide, in all three languages.
- URLs contain `#`: GitHub Pages cannot open nested URLs directly.
