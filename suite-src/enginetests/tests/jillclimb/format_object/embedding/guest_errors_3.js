/*---
description: jillclimb format_object::embedding::guest_errors_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
Intl.NumberFormat(["en", "bad_tag"], null);

});

;__ce.end(undefined);
