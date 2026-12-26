/*---
description: yantra es5/Math/asinh.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
assert(Number.isNaN(Math.asinh()));
assert(Number.isNaN(Math.asinh(undefined)));
assert.strictEqual(Math.asinh(null), 0);
assert.strictEqual(Math.asinh(0), 0);
assert.strictEqual(Math.asinh(""), 0);
assert(isNaN(Math.asinh("abcd")));
assert.doubleEqual(Math.asinh("1.2"), 1.015973134179692);
assert.doubleEqual(Math.asinh(" 1.2"), 1.015973134179692);
assert.doubleEqual(Math.asinh(1), 0.8813735870195429);
assert.doubleEqual(Math.asinh(-1), -0.8813735870195428);
assert.doubleEqual(Math.asinh(2), 1.4436354751788103);
;__ce.end(undefined);
