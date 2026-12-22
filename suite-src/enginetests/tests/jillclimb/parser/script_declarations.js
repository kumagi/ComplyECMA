/*---
description: jillclimb parser::script_declarations
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "let x; if (true) { var x; }");

;__ce.end(undefined);
