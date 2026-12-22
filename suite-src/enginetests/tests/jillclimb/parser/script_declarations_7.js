/*---
description: jillclimb parser::script_declarations_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "switch (n) {case 1: let x; default: let x;}");

;__ce.end(undefined);
