/*---
description: jillclimb dynamic::constructor_boundaries_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "a) { return a; } function f(");

;__ce.end(undefined);
