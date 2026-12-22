/*---
description: jillclimb dynamic::constructor_rejects_symbols
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "return x");

;__ce.end(undefined);
