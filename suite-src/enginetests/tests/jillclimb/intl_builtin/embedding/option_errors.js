/*---
description: jillclimb intl_builtin::embedding::option_errors
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
"text".normalize("nfc");

});

;__ce.end(undefined);
