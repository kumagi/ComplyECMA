/*---
description: jillclimb temporal_input::property_bags
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const d = Temporal.PlainDate.from({ year: 2024, monthCode: "M02", day: 99 });
checkEval(d.day === 29 && d.with({ year: 2023 }).day === 28
  && d.with({ month: 12 }).monthCode === "M12", "true");


;__ce.end(undefined);
