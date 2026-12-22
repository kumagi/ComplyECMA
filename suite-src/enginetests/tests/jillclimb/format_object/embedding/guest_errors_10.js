/*---
description: jillclimb format_object::embedding::guest_errors_10
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
Intl.DateTimeFormat().format(NaN);

});

;__ce.end(undefined);
