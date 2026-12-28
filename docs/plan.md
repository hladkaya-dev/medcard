# Plan

## Stack for the first version

| What                     | Why                                     |
| ------------------------ | --------------------------------------- |
| React + TypeScript       | UI with errors caught before running    |
| Vite                     | Development server and production build |
| TanStack Router          | Navigation between screens              |
| shadcn/ui + Tailwind CSS | UI components in our own style          |
| IndexedDB                | Database on the phone                   |
| GitHub Pages             | Free hosting                            |

The first version has no server: the data stays on the phone.

## Iterations

1. **Base.** An empty app with three sections and a language switch (Belarusian, Polish, English).
   Done when it opens at the link on an iPhone and the language changes.
2. **Doctors.** "Regular" and "One-off" tabs, doctor card, adding a doctor, calling, copying the address, directions.
   Done when an added doctor is still there after the app is closed.
3. **Schedule.** Visits by year, marking a visit as done, calculating the next date.
   Done when marking a visit puts the next one in the right year.
4. **Booking.** "Time to book" a month ahead, the booked date, a copy of the data in a file.
   Done when the data is restored from the file.
5. **Phone.** Offline mode and a Home Screen icon.
   Done when the app opens in airplane mode.

Until iteration 4, enter trial data only: there is no backup yet, so it can be lost.

## After the first version

- Documents and "Show to the doctor"
- Questions for the doctor and follow-ups after a visit
- Server, notifications and document recognition. Probably Supabase in an EU region, with encryption
  on the phone before sending; not decided yet.

## How an iteration works

1. A short plan that can be corrected.
2. A pull request with the changes.
3. The merge, after which the site is deployed automatically.
4. A check on the phone against the "Done when" line.
5. One or two ideas for the future. Nothing is added without agreement.
