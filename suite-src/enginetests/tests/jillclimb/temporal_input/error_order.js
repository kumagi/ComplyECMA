/*---
description: jillclimb temporal_input::error_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
Temporal.PlainDate.from({
  day: 0,
  get month() {
    throw 42;
  },
});

});

;__ce.end(undefined);
