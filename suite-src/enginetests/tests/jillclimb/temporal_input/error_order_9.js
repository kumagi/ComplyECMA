/*---
description: jillclimb temporal_input::error_order_9
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
Temporal.PlainDate.from("2024-02-31", {
  get overflow() {
    throw 42;
  },
});

});

;__ce.end(undefined);
