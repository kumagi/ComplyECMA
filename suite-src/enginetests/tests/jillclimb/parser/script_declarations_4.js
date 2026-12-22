/*---
description: jillclimb parser::script_declarations_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "const {a: [x], b: \\u0078} = o;");

;__ce.end(undefined);
