# Medcard

A home medical record: a checkup schedule, doctors and documents on your phone, ready to show at an appointment.

App: https://hladkaya-dev.github.io/medcard/

This repository is public. It holds only code and made-up examples, never real medical data.

- [Plan and iterations](docs/plan.md)
- [Server and database](docs/server.md)
- [Architecture and working rules](CLAUDE.md)

## Running locally

Requires Node.js 22.18 or newer (`node -v`).

```sh
git clone https://github.com/hladkaya-dev/medcard.git
cd medcard
npm install
npm run dev
```

The app opens at http://localhost:5173/medcard/ and updates as you save files.
Doctors come from the server, so run `npm run dev:server` in a second terminal.

| Command              | What it does                                                                        |
| -------------------- | ----------------------------------------------------------------------------------- |
| `npm run dev`        | Development server with HMR                                                         |
| `npm run dev:server` | API server and its database, needs `server/.env`: see [setup](docs/server.md#setup) |
| `npm run format`     | Formats the code with Prettier                                                      |
| `npm run lint`       | ESLint, including the FSD layer boundaries                                          |
| `npm run typecheck`  | Type check                                                                          |
| `npm run check`      | Formatting, linter, types, build and server tests, the same as in CI                |
| `npm run preview`    | Serves the production build (after `npm run build`)                                 |

## Making changes

Work happens in a separate branch and reaches `main` through a pull request.
CI runs `npm run check`, and the site is deployed automatically after the merge.
