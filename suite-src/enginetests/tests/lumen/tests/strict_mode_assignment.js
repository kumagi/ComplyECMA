/*---
description: lumen tests::strict_mode_assignment
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {
'use strict'; undeclaredStrict = 1;
});

;__ce.end(undefined);
