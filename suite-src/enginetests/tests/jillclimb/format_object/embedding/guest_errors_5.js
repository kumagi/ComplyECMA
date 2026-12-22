/*---
description: jillclimb format_object::embedding::guest_errors_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
Intl.NumberFormat("en", { roundingIncrement: 3 });

});

;__ce.end(undefined);
