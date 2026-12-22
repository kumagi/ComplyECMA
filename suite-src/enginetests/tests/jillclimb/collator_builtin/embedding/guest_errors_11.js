/*---
description: jillclimb collator_builtin::embedding::guest_errors_11
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
String.prototype.localeCompare.call(null);

});

;__ce.end(undefined);
