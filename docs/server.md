# Server and database

A Node.js server in `server/` and a free PostgreSQL database on [Neon](https://neon.com).
The browser never talks to the database: only the server knows the connection string.

```
GitHub Pages: the app  ->  Render: the server, Fastify on Node.js  ->  Neon: the PostgreSQL database
```

GitHub Pages serves only ready files and cannot run Node.js, so the app stays there and the server
runs on [Render](https://render.com). For development it runs locally.

| What                 | Why                                                      |
| -------------------- | -------------------------------------------------------- |
| Fastify              | HTTP routes, input validation, logging. Made for Node.js |
| pg                   | PostgreSQL driver, queries in plain SQL                  |
| Better Auth (step 3) | Sign-in with email and password                          |

Node.js runs the TypeScript files directly, so the server has no build step.

## Files

- `src/main.ts` starts the server: reads the settings and connects the parts.
- `src/app.ts` puts the app together from routes. Tests use it with a fake database.
- `src/database.ts` holds the database connection.
- `src/modules/` has a folder per topic, with tests next to the code. A module such as `doctors` is
  split by responsibility: `doctors.routes.ts` speaks HTTP, `doctors.repository.ts` holds the SQL.
  `doctors.service.ts` appears between them once there are rules to keep, such as calculating a date.
- `src/db/migrations/` describes the tables. `src/db/seed.sql` holds made-up doctors.
- `src/db/setup.ts` creates the tables and adds the made-up doctors if there are none yet. It runs
  by itself before `npm run dev:server`, and a second run changes nothing.

Never edit a migration that has been applied: add a new file with the next number.

## Setup

1. Create a free project at https://neon.com. Choose the region AWS Europe Central 1 (Frankfurt).
2. Press Connect and copy the connection string. It contains the password: do not commit it or paste
   it into a chat.
3. Copy `server/.env.example` to `server/.env` and put the string into `DATABASE_URL`.
4. Run `npm install`, then `npm run dev:server`. The terminal shows `Applied 001-doctors.sql` and
   `Added made-up doctors`.
5. Open http://localhost:3000/api/health: it should show `{"database":"ok"}`. The doctors are visible
   in the Neon console, under Tables.

## Hosting on Render

`render.yaml` describes the service, and Render updates it after every merge that changes the server.
Migrations run during that update. The address of the server is in `.env.production`.

To create the service: in the Render dashboard press New, Blueprint, connect this repository, choose
the branch `main` and enter `DATABASE_URL`. The connection string is stored only there and in the local
`server/.env`.

- The free server falls asleep after 15 minutes without requests and needs about a minute to wake up.
  The app keeps trying for a minute and a half and says that the server is waking up.
- There is no sign-in yet, so anyone with the address can read the doctors. The server only reads, and
  the data must stay made up until sign-in works.
- Do not set a health check on `/api/health`: frequent checks would keep the database awake and use up
  its free hours.

## List of doctors

`GET /api/doctors` returns an array sorted by name. Dates are `YYYY-MM-DD` strings.

```json
[
  {
    "id": "0b6f2f0e-8f5e-4c43-9d0e-2f3f0c1f7a11",
    "name": "dr Ewa Przykładowa",
    "specialty": "Gynaecologist",
    "phone": "+48 000 000 002",
    "visitEveryMonths": 12,
    "lastVisit": "2026-02-11",
    "bookedVisit": "2027-02-11"
  }
]
```

`visitEveryMonths` is `null` for a one-off doctor; `phone`, `lastVisit` and `bookedVisit` can be `null`.
The next visit is not in the response: the app calculates it.

## Steps

The owner writes the routes to practise Node.js. Claude prepares the base and reviews.

1. Base: the server starts, creates the doctors table and fills it with made-up doctors.
2. `GET /api/doctors`: a route that lists doctors.
3. Sign-in. From then on the server checks the owner of a record in every request.
4. Doctors for real: an owner for every record, adding and changing. The last version to
   reach the server wins.

Until step 3 the server only reads and holds made-up data only.

## Sign-in across two domains

The app and the server are on different domains, and Safari can block sign-in cookies in that case.
So after sign-in the server will return a token, and the app will send it in the `Authorization` header
([Better Auth bearer plugin](https://better-auth.com/docs/plugins/bearer.md)).

The trade-off: JavaScript can read such a token, unlike an `HttpOnly` cookie, so a malicious script on
the page could steal it. To reduce the risk: no third-party scripts, a strict Content Security Policy,
sessions that expire and can be revoked, and a server that accepts requests only from the app's origin.
All sites under `hladkaya-dev.github.io` share one origin, so other projects there must be trusted too.
A custom domain for both parts would allow `HttpOnly` cookies.

## Not decided yet

Encrypting records on the phone before sending.

## Free plan limits

Render: 750 hours a month, enough for one server running all the time
([terms](https://render.com/docs/free), checked on 2026-12-29).

Neon: 1 GB per project and a 6-hour restore window, so the copy of the data in a file is still needed
([pricing](https://neon.com/pricing.md), checked on 2026-12-28).
