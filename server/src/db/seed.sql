-- Made-up doctors from the mockups. Dates count from today, so that one of them is always due soon.
insert into doctors (name, specialty, phone, visit_every_months, last_visit, booked_visit) values
  ('dr Jan Wzorowy', 'Dentist', '+48 000 000 001', 6, current_date - interval '5 months', null),
  ('dr Ewa Przykładowa', 'Gynaecologist', '+48 000 000 002', 12, current_date - interval '11 months', current_date + 44),
  ('dr Anna Przykładowa', 'Endocrinologist', '+48 000 000 003', 12, current_date - interval '8 months', null),
  ('dr Piotr Wzorowy', 'Gastroenterologist', '+48 000 000 004', 12, current_date - interval '3 months', null),
  ('dr Adam Przykładowy', 'Orthopaedist', '+48 000 000 005', null, current_date - interval '10 months', null),
  ('dr Maria Wzorowa', 'Dermatologist', null, null, current_date - interval '18 months', null),
  ('dr Tomasz Wzorowy', 'Cardiologist', '+48 000 000 007', null, null, null);
