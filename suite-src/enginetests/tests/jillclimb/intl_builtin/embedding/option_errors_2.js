/*---
description: jillclimb intl_builtin::embedding::option_errors_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
Intl.supportedValuesOf("Unit");

});

;__ce.end(undefined);
