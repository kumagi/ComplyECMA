/*---
description: jillclimb parser::script_declarations_33
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "function f({x}) { let x; }");

;__ce.end(undefined);
