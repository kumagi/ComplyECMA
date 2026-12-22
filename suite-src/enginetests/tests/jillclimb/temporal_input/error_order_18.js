/*---
description: jillclimb temporal_input::error_order_18
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
Temporal.PlainDate.from("-271821-04-19").toPlainDateTime();

});

;__ce.end(undefined);
