/*---
description: jillclimb duration_format_builtin::proxy_reads
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "";
const opts = new Proxy(
  { style: "digital" },
  {
    get(t, k, r) {
      if (r !== opts) throw 1;
      log += k + " ";
      return t[k];
    },
  },
);
const f = new Intl.DurationFormat("en", opts);
checkEval(log
  === "localeMatcher numberingSystem style years yearsDisplay months monthsDisplay weeks weeksDisplay days daysDisplay hours hoursDisplay minutes minutesDisplay seconds secondsDisplay milliseconds millisecondsDisplay microseconds microsecondsDisplay nanoseconds nanosecondsDisplay fractionalDigits ", "true");


;__ce.end(undefined);
