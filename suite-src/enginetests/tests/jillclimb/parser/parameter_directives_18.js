/*---
description: jillclimb parser::parameter_directives_18
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "function f(...a = 1) {}");

;__ce.end(undefined);
