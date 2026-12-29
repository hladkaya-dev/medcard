# Task 1: a route that lists doctors

Write `GET /api/doctors`. It reads doctors from the database and returns them as JSON.

## Before you start

Follow the [setup](../server.md#setup) until `/api/health` answers `{"database":"ok"}`. The `doctors`
table and seven made-up doctors are already there; its columns are in
`server/src/db/migrations/001-doctors.sql`.

## The response

An array sorted by name. The app relies on exactly these fields:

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

- `visitEveryMonths` is `null` for a one-off doctor.
- `phone`, `lastVisit` and `bookedVisit` can be `null`.
- The next visit is not in the response: the app calculates it, so that it also works offline.

## Done when

- http://localhost:3000/api/doctors returns status 200 and all seven doctors in the shape above.
- With an empty table it returns `[]`, not an error.
- A test checks the response using a fake database.
- `npm run format` has been run and `npm run check` passes.

## Hints

- `server/src/modules/health/health.routes.ts` is the pattern: a function that takes the database and
  returns a Fastify plugin. Where does `app.ts` connect it?
- Make a `modules/doctors` folder with two files: `doctors.repository.ts` knows the SQL,
  `doctors.routes.ts` knows HTTP. It is the same idea as the port and adapter in the app.
- `database.query` takes a type for the row: `query<Doctor>(...)`. It returns an array of rows.
- Columns are in `snake_case` and the response is in `camelCase`. SQL can rename a column in the
  result: `last_visit as "lastVisit"`.
- Name the columns in `select` instead of using `*`. Think about what would leak if someone later
  added a private column.
- What happens if you do not catch a database error? Stop the server's access to the database, open
  the route and compare the response with the server log. Is that response fine to show to a user?

## When you are done

Push a branch and ask Claude to review it. If you are stuck, ask for a hint rather than a solution.
