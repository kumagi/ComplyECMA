/*---
description: jillclimb parser::preserve_strictness
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "function f(a,a){'use strict'}");

;__ce.end(undefined);
