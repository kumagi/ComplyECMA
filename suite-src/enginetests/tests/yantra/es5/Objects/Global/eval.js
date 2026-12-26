/*---
description: yantra es5/Objects/Global/eval.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
assert.strictEqual(5, eval(5));
var e5 = eval("5");
assert.strictEqual(5, e5);
assert.strictEqual((5 + 6), eval("5 + 6"));
;__ce.end(undefined);
