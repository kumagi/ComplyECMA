/*---
description: lumen tests::proto_dup_literal_vs_pattern
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var x, y; ({ __proto__: x, __proto__: y } = { a: 1 }); String(x === y)
;
var x; ({ __proto__: x } = {}); checkEval(String(x === Object.prototype), "true");

;__ce.end(undefined);
