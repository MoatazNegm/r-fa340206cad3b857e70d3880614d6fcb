# Task: the date field of a saved record cannot handle a stored date with a time of day

## Fault
The form loads a saved record's date into `orderDate` exactly as stored. A stored date may carry a time of day,
for example `2026-03-10T09:15:00.000Z`. Then:
- when that day is today, the form says "Future dates are not allowed" and Save stays locked until the next day;
- on any day, the date field shows empty and, because it is required, the browser refuses Save until a date is
  picked again.
First run your own test to see both on the unchanged tree.

## What it must do
1. Only the day is compared with today: a stored date with a time, of today or earlier, gives no message, no red
   field and an unlocked Save button. A later day (with or without a time) is refused as now.
2. The date field shows the day of the stored value as `YYYY-MM-DD`.
3. Save without touching the field sends the stored value unchanged, time included: do not rewrite `orderDate`
   when nothing was picked. A date the user picks is kept and sent as now.
4. The day of a stored value is its leading `YYYY-MM-DD` when it starts with one (no time-zone conversion).
   Today stays the UTC day, as now.
5. A value that is empty, missing, not a string or not starting with a date must not throw; an empty field behaves
   as now.

## What must stay as it is
- All user-visible text, the locked (frozen) behaviour, the delivery figures worked out when the date changes,
  and the names `today` and `getDatePlusDays`.

## Success
- `node --test` passes; add your own tests under `test/` (made-up data only). `harness/load.js` runs the regions.
- Change only lines inside the region markers (and add tests). Do not rename or move the markers. A new helper is
  declared inside `r01-date-helpers`. No new packages.
- `r01-date-helpers` stands above the declaration of the form state: what you add there must not read `orderDate`
  or other state when it is declared or called without it. Pass the value in as an argument.
- The harness reads the markup: keep `value={...}`, `max={...}`, `disabled={...}`, `onChange={...}`,
  `className={...}` as attributes and the message in the form `{condition && (<div ...>...</div>)}`.
