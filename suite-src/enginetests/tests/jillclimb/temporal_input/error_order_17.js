/*---
description: jillclimb temporal_input::error_order_17
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
Temporal.PlainTime.from("12:00").with({
  calendar: null,
  get timeZone() {
    throw 42;
  },
});

});

;__ce.end(undefined);
