/*---
description: jillclimb parser::script_declarations_22
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "class C { static { let x; { var x; } } }");

;__ce.end(undefined);
