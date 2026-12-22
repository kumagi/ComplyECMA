/*---
description: jillclimb collator_builtin::embedding::guest_errors
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
Intl.Collator.prototype.compare;

});

;__ce.end(undefined);
