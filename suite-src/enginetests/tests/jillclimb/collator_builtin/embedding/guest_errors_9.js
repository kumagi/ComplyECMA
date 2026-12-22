/*---
description: jillclimb collator_builtin::embedding::guest_errors_9
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
Intl.Collator("en", { sensitivity: "" });

});

;__ce.end(undefined);
