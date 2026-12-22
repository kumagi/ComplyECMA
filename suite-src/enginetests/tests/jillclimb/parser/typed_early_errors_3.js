/*---
description: jillclimb parser::typed_early_errors_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "({x = {y = 1}} = o)");

;__ce.end(undefined);
