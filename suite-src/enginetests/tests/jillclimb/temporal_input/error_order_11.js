/*---
description: jillclimb temporal_input::error_order_11
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
Temporal.PlainTime.from(
  {},
  {
    get overflow() {
      throw 42;
    },
  },
);

});

;__ce.end(undefined);
