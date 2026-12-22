/*---
description: jillclimb parser::script_declarations_27
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "function f(x, x) { 'use strict'; }");

;__ce.end(undefined);
