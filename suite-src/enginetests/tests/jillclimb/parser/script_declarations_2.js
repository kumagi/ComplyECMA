/*---
description: jillclimb parser::script_declarations_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "{ var x; } let x;");

;__ce.end(undefined);
