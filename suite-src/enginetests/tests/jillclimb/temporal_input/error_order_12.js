/*---
description: jillclimb temporal_input::error_order_12
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
Temporal.PlainTime.from({ hour: -1 }, { overflow: "reject" });

});

;__ce.end(undefined);
