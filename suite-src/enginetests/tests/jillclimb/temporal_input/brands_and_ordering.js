/*---
description: jillclimb temporal_input::brands_and_ordering
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const dt = new Temporal.PlainDateTime(1999, 1, 2, 3);
Object.defineProperty(dt, "day", {
  get() {
    throw 1;
  },
});
const d = Temporal.PlainDate.from(dt);
checkEval(d.day === 2 && Temporal.PlainTime.from(dt).hour === 3, "true");


;__ce.end(undefined);
