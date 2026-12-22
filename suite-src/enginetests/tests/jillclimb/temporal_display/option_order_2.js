/*---
description: jillclimb temporal_display::option_order_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const tm = new Temporal.PlainTime(0, 0, 59);
const inherited = {
  get fractionalSecondDigits() {
    this.roundingMode = "ceil";
    this.smallestUnit = "minute";
    return 1;
  },
};
checkEval(tm.toString(Object.create(inherited)) === "00:01", "true");


;__ce.end(undefined);
