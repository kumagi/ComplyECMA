/*---
description: jillclimb temporal_read::proxied_conversion
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "";
const p = new Proxy(
  {},
  {
    get(t, k, r) {
      if (k !== Symbol.toPrimitive) throw 1;
      return function(hint) {
        if (this !== r) throw 2;
        log += hint;
        return hint === "number" ? 29 : "M02";
      };
    },
  },
);
const d = Temporal.PlainDate.from({ year: 2024, monthCode: p, day: p });
checkEval(d.day === 29 && d.month === 2 && log === "numberstring", "true");


;__ce.end(undefined);
