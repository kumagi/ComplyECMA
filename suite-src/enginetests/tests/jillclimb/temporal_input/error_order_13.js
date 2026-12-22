/*---
description: jillclimb temporal_input::error_order_13
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
Temporal.Duration.from({
  days: 1.5,
  get hours() {
    throw 42;
  },
});

});

;__ce.end(undefined);
