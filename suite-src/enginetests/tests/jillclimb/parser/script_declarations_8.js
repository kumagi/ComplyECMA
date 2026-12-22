/*---
description: jillclimb parser::script_declarations_8
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "for (let {x} of a) { var x; }");

;__ce.end(undefined);
