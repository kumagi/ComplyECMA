/*---
description: jillclimb format_object::embedding::guest_errors_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
Intl.NumberFormat().formatRange(NaN, 2);

});

;__ce.end(undefined);
