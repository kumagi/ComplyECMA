/*---
description: jillclimb dynamic::constructor_boundaries_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "return 1; } function f() {");

;__ce.end(undefined);
