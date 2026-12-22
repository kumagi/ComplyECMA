/*---
description: jillclimb collator_builtin::embedding::guest_errors_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
Intl.Collator.prototype.resolvedOptions();

});

;__ce.end(undefined);
