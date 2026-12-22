/*---
description: jillclimb temporal_input::property_bags_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const j = Temporal.PlainDate.from({
  calendar: "japanese",
  era: "reiwa",
  eraYear: 1,
  month: 5,
  day: 1,
});
checkEval(j.year === 2019 && j.with({ month: 4 }).era === "heisei", "true");


;__ce.end(undefined);
