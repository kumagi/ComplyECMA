/*---
description: jillclimb parser::script_declarations_28
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "function f(x, x, y=0) {}");

;__ce.end(undefined);
