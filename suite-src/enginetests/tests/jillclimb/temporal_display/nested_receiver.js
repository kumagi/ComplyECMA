/*---
description: jillclimb temporal_display::nested_receiver
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const first = new Temporal.PlainTime(1, 23, 45, 678);
const second = new Temporal.PlainTime(9, 8, 7, 120);
let nested;
const result = first.toString({
  get fractionalSecondDigits() {
    nested = second.toString({ fractionalSecondDigits: 1 });
    return 2;
  },
  roundingMode: "ceil",
}, second);
checkEval(nested === "09:08:07.1" && result === "01:23:45.68", "true");


;__ce.end(undefined);
