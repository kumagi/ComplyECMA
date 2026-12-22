/*---
description: jillclimb temporal_read::inherited_reads_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
log = "";
const delta = new Proxy(
  { days: 1 },
  {
    get(t, k) {
      log += k + " ";
      return t[k];
    },
  },
);
checkEval(Temporal.Duration.from(delta).days === 1
  && log
    === "days hours microseconds milliseconds minutes months nanoseconds seconds weeks years ", "true");


;__ce.end(undefined);
