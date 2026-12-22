/*---
description: jillclimb format_object::embedding::guest_errors_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
Intl.NumberFormat.prototype.formatToParts(1);

});

;__ce.end(undefined);
