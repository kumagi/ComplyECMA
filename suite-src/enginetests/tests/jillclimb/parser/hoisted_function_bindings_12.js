/*---
description: jillclimb parser::hoisted_function_bindings_12
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "function o(){function f(){let a, a} function f(){}}");

;__ce.end(undefined);
