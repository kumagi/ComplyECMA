/*---
description: jillclimb collator_builtin::embedding::guest_errors_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
Intl.Collator("en", { collation: "x" });

});

;__ce.end(undefined);
