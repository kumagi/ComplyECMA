/*---
description: jillclimb tail_call::private_lexicals_take_bounded_space
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "let k = n - 1;\nreturn f(k);\n");

;__ce.end(undefined);
