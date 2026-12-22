/*---
description: jillclimb temporal_input::error_order_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
Temporal.PlainDate.from({
  monthCode: {
    toString() {
      return 1;
    },
  },
  get year() {
    throw 42;
  },
});

});

;__ce.end(undefined);
