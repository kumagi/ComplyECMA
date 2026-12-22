/*---
description: jillclimb temporal_display::option_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const z = new Temporal.ZonedDateTime(0n, "UTC");
let events = "";
function option(mark, s) {
  events += mark;
  return {
    toString() {
      events += ".";
      return s;
    },
  };
}
const o = {
  get timeZoneName() {
    return option("Z", "critical");
  },
  get smallestUnit() {
    return option("S", "minute");
  },
  get roundingMode() {
    return option("R", "ceil");
  },
  get offset() {
    return option("O", "never");
  },
  get fractionalSecondDigits() {
    return option("F", "auto");
  },
  get calendarName() {
    return option("C", "critical");
  },
};
checkEval(z.toString(o) === "1970-01-01T00:00[!UTC][!u-ca=iso8601]"
  && events === "C.F.O.R.S.Z.", "true");


;__ce.end(undefined);
