/*---
description: yantra es5/Math/ceil.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
assert(Number.isNaN(Math.ceil()));
assert(Number.isNaN(Math.ceil(undefined)));
assert.strictEqual(Math.ceil(null), 0);
assert.strictEqual(Math.ceil(0), 0);
assert.strictEqual(Math.ceil(""), 0);
assert(Number.isNaN(Math.ceil("abcd")));
assert.strictEqual(Math.ceil("1.2"), 2);
assert.strictEqual(Math.ceil(" 1.2"), 2);
assert.strictEqual(Math.ceil(.095), 1);
assert.strictEqual(Math.ceil(4), 4);
assert.strictEqual(Math.ceil(7.004), 8);
assert.strictEqual(Math.ceil(-7.004), -7);

;__ce.end(undefined);
