/*---
description: jillclimb temporal_options::spring_transition
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function ny(d, h, m) {
  return new Temporal.PlainDateTime(2024, 3, d, h, m)
    .toZonedDateTime("America/New_York");
}
checkEval(ny(10, 12, 0).round("day").day === 10 && ny(10, 12, 30).round("day").day === 11, "true");


;__ce.end(undefined);
