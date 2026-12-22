/*---
description: jillclimb intl_builtin::embedding::calendar_inventory
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const ids = Intl.supportedValuesOf("calendar");
const expected = [
  "buddhist",
  "chinese",
  "coptic",
  "dangi",
  "ethioaa",
  "ethiopic",
  "gregory",
  "hebrew",
  "indian",
  "islamic-civil",
  "islamic-tbla",
  "islamic-umalqura",
  "iso8601",
  "japanese",
  "persian",
  "roc",
];
const date = new Temporal.PlainDate(2026, 7, 1);
function resolves(input, name) {
  const f = new Intl.DateTimeFormat("en", { calendar: input });
  return f.resolvedOptions().calendar === name
    && date.withCalendar(input).calendarId === name;
}
let count = 0;
for (let i = 0; i < ids.length; ++i) {
  if (ids[i] === expected[i] && resolves(ids[i], ids[i])) ++count;
}
checkEval(ids.length === expected.length && resolves("islamicc", "islamic-civil")
  && resolves("ethiopic-amete-alem", "ethioaa") && count, "16");


;__ce.end(undefined);
