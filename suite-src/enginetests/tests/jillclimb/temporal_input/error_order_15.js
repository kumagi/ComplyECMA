/*---
description: jillclimb temporal_input::error_order_15
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
Temporal.ZonedDateTime.from("1900-01-01T00:00+00:09:00[Europe/Paris]");

});

;__ce.end(undefined);
