/*---
description: jillclimb parser::hoisted_function_bindings_16
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "function o(){'use strict'; {function f(){} function f(){}}}");

;__ce.end(undefined);
