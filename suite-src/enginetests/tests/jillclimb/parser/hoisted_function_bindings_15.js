/*---
description: jillclimb parser::hoisted_function_bindings_15
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "function o(f){function f(){} function f(){} let f}");

;__ce.end(undefined);
