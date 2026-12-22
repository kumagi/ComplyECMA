/*---
description: jillclimb parser::hoisted_function_bindings_11
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "function f(){ let a; let a } function f(){}");

;__ce.end(undefined);
