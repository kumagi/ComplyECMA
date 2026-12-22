/*---
description: jillclimb collator_builtin::embedding::guest_errors_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
Intl.Collator("en", { localeMatcher: "best-fit" });

});

;__ce.end(undefined);
