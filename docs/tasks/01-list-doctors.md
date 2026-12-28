# Task 1: a route that lists doctors

Write `GET /api/doctors`. It reads doctors from the database and returns them as JSON.

## Before you start

Follow the [setup](../server.md#setup) until `/api/health` answers `{"database":"ok"}`.
Then run this in the Neon SQL Editor. It is a practice table with made-up doctors; the real one comes
later, once sign-in and encryption are settled.

```sql
create table doctors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  specialty text not null
);

insert into doctors (name, specialty) values
  ('dr Jan Wzorowy', 'Cardiologist'),
  ('dr Anna Przykładowa', 'Dentist');
```

## Done when

- http://localhost:3000/api/doctors returns status 200 and both doctors, sorted by name:
  `[{ "id": "…", "name": "dr Anna Przykładowa", "specialty": "Dentist" }, …]`
- With an empty table it returns `[]`, not an error.
- A test checks the response using a fake database.
- `npm run format` has been run and `npm run check` passes.

## Hints

- `server/src/modules/health/health.routes.ts` is the pattern: a function that takes the database and
  returns a Fastify plugin. Where does `app.ts` connect it?
- Make a `modules/doctors` folder with two files: `doctors.repository.ts` knows the SQL,
  `doctors.routes.ts` knows HTTP. It is the same idea as the port and adapter in the app.
- `database.query` takes a type for the row: `query<Doctor>(...)`. It returns an array of rows.
- Name the columns in `select` instead of using `*`. Think about what would leak if someone later
  added a private column.
- What happens if you do not catch a database error? Stop the server's access to the database, open
  the route and compare the response with the server log. Is that response fine to show to a user?

## When you are done

Push a branch and ask Claude to review it. If you are stuck, ask for a hint rather than a solution.
