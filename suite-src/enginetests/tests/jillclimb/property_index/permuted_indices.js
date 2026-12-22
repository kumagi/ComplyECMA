/*---
description: jillclimb property_index::permuted_indices
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("const a = new Array(8192);\nlet i = 0;\nwhile (i < a.length) {\n  a[(i * 787) % 8192] = i;\n  i++;\n}\n"), "8191");

;__ce.end(undefined);
