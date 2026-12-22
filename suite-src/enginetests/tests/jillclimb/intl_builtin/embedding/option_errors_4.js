/*---
description: jillclimb intl_builtin::embedding::option_errors_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
Intl.Segmenter("en");

});

;__ce.end(undefined);
