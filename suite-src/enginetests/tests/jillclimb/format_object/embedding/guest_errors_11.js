/*---
description: jillclimb format_object::embedding::guest_errors_11
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
Intl.DateTimeFormat().formatRange(0);

});

;__ce.end(undefined);
