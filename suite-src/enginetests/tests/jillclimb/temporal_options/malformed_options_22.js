/*---
description: jillclimb temporal_options::malformed_options_22
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
new Temporal.Duration(0, 1).total("days");

});

;__ce.end(undefined);
