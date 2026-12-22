/*---
description: jillclimb lower::program::block_bindings
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("{ let \\u0061 = '\\uD800'; var b; typeof (missing); }"), "undefined");

;__ce.end(undefined);
