# Copilot review instructions

## Event data (`js/data.js` `EVENTS`, `docs/routines/monthly-events-refresh.md`)

Event entries are checked against outside sources: organiser sites, the city's
WinterGoud programme, Visit Groningen, news articles, and sometimes the owner's
screenshots of pages such as Instagram. You cannot open those pages, and the
owner checks them before merging. So:

- Do not raise "needs human verification", "needs a closer look" or similar
  only because an outside page, a screenshot or an organiser source is not
  available to you. Do not treat an entry as unverified for that reason.
- When sources disagree, for example a listing's hours against the
  organiser's, the code comment above the entry says which source the entry
  follows and why. That is a recorded decision, not an open issue. Flag it only
  if the entry does not match the source its own comment names.
- A new or changed dated entry should have a code comment, or a refresh-log
  row, that names its source and the date it was read. Flag one that gives no
  source at all.

Still review everything you can check from the diff itself:

- `date`, `endDate`, `startTime`, `endTime` and the per-day `hours` map agree
  with each other (`hours` keys fall inside `date`..`endDate`, times are
  `HH:MM`, each start is before its end).
- The `tip` agrees with the entry's own fields: dates, days, hours, price and
  `free`. The `en` and `nl` texts say the same thing.
- Required fields are present: `id`, `date`, `title`, `location` and `tip`,
  with both `en` and `nl` in `title`, `location` and `tip`. `url` is expected
  on dated events but is optional on recurring holidays such as `koningsdag`.
- `id` values are unique. Most end in the year, or in the full date when one
  event has several dated entries (`kerstmarkt-bourtange-2026-12-05`), but
  recurring holidays have no year.
- Flags such as `free` and `kidFriendly` are not contradicted by the tip.
- Syntax, escaping of quotes in strings, and lint problems.
