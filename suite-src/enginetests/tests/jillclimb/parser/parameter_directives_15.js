/*---
description: jillclimb parser::parameter_directives_15
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "({set x(...a) {}})");

;__ce.end(undefined);
