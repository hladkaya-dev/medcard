create table doctors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  specialty text not null,
  phone text,
  -- Empty for a one-off doctor.
  visit_every_months integer check (visit_every_months > 0),
  last_visit date,
  -- The exact day once a visit is booked. Until then the app calculates the month of the next visit.
  booked_visit date
);
