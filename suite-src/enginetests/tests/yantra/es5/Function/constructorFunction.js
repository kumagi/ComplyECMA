/*---
description: yantra es5/Function/constructorFunction.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var fx = new Function("a", "b", "return a + b;");
assert.strictEqual(fx(1, 2), 3);

;__ce.end(undefined);
