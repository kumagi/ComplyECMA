/*---
description: jillclimb temporal_input::error_order_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
Temporal.PlainDate.from({
  monthCode: "bad",
  get year() {
    throw 42;
  },
});

});

;__ce.end(undefined);
