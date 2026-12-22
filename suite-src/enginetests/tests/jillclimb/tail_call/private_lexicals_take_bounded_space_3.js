/*---
description: jillclimb tail_call::private_lexicals_take_bounded_space_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "for (let k = n;;) return f(k - 1);\n");

;__ce.end(undefined);
