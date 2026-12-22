/*---
description: jillclimb intl_builtin::embedding::option_errors_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
Intl.Segmenter.supportedLocalesOf("en", null);

});

;__ce.end(undefined);
