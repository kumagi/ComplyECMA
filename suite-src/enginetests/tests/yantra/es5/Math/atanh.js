/*---
description: yantra es5/Math/atanh.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
assert(Number.isNaN(Math.atanh()));
assert(Number.isNaN(Math.atanh(undefined)));
assert.strictEqual(Math.atanh(null), 0);
assert.strictEqual(Math.atanh(0), 0);
assert.strictEqual(Math.atanh(""), 0);
assert(isNaN(Math.atanh("abcd")));
assert(isNaN(Math.atanh("1.2")));
assert(isNaN(Math.atanh(" 1.2")));
assert.strictEqual(Math.atanh(-1), Number.NEGATIVE_INFINITY);
assert.doubleEqual(Math.atanh(0.5), 0.5493061443340549);
assert.strictEqual(Math.atanh(1), Number.POSITIVE_INFINITY);
;__ce.end(undefined);
