# Server and database

A Node.js server in `server/` and a free PostgreSQL database on [Neon](https://neon.com).
The browser never talks to the database: only the server knows the connection string.

```
phone: screens + IndexedDB  ->  server: Hono on Node.js  ->  database: PostgreSQL on Neon
```

| What | Why |
| --- | --- |
| Hono | HTTP routes built on the same `Request` and `Response` as `fetch` in the browser |
| pg | PostgreSQL driver |
| Drizzle (step 3) | Tables described in TypeScript, migrations generated from them |
| Better Auth (step 2) | Sign-in with email and password |

Node.js runs the TypeScript files directly, so the server has no build step.

## Files

- `src/main.ts` starts the server: reads the settings and connects the parts.
- `src/app.ts` holds the routes. It receives the database from outside, so tests can pass in a fake.
- `src/database.ts` holds the database connection.

## Setup

1. Create a free project at https://neon.com. Choose the region AWS Europe Central 1 (Frankfurt).
2. Press Connect and copy the connection string. It contains the password: do not commit it or paste
   it into a chat.
3. Copy `server/.env.example` to `server/.env` and put the string into `DATABASE_URL`.
4. Run `npm install`, then `npm run dev:server`, and open http://localhost:3000/api/health.
   It should show `{"database":"ok"}`.

## Steps

1. The server starts and reaches the database.
2. Sign-in. The server checks the owner of a record in every request.
3. Doctors: the table, the routes and sync with IndexedDB. The last version to reach the server wins.

Not decided yet: encrypting records on the phone before sending, and where to host the server.
When it is hosted, the site should be served from the same domain as the API, because Safari can
block sign-in cookies across domains.

## Free plan limits

1 GB per project, a 6-hour restore window, so the copy of the data in a file is still needed
([pricing](https://neon.com/pricing.md), checked on 2026-12-28).
