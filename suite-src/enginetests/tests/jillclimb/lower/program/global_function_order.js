/*---
description: jillclimb lower::program::global_function_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("'use strict'; var unused; function* \\u0061(){yield 1} function b(){} function a(){} var a;"), "use strict");

;__ce.end(undefined);
