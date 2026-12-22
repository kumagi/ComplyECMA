/*---
description: jillclimb intl_builtin::embedding::option_errors_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
new Intl.Segmenter(["en", "bad_tag"], null);

});

;__ce.end(undefined);
