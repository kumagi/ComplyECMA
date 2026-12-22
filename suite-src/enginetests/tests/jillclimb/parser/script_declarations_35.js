/*---
description: jillclimb parser::script_declarations_35
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "let C; class C {}");

;__ce.end(undefined);
