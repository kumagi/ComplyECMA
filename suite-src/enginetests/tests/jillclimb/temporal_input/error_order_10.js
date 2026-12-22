/*---
description: jillclimb temporal_input::error_order_10
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
Temporal.PlainTime.from(
  { minute: { valueOf() {} } },
  {
    get overflow() {
      throw 42;
    },
  },
);

});

;__ce.end(undefined);
