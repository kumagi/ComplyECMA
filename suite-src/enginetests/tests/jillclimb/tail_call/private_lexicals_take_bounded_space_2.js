/*---
description: jillclimb tail_call::private_lexicals_take_bounded_space_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "{\n  const k = n;\n  {\n    let i = k - 1;\n    return f(i);\n  }\n}\n");

;__ce.end(undefined);
