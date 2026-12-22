/*---
description: jillclimb parser::script_declarations_18
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "'use strict'; { function f() {} function f() {} }");

;__ce.end(undefined);
