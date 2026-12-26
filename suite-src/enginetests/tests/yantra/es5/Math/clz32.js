/*---
description: yantra es5/Math/clz32.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
assert.strictEqual(Math.clz32(), 32);
assert.strictEqual(Math.clz32(undefined), 32);
assert.strictEqual(Math.clz32(null), 32);
assert.strictEqual(Math.clz32(0), 32);
assert.strictEqual(Math.clz32(""), 32);
assert.strictEqual(Math.clz32("abcd"), 32);
assert.strictEqual(Math.clz32("1.2"), 31);
assert.strictEqual(Math.clz32(" 1.2"), 31);
// 00000000000000000000000000000001
assert.strictEqual(Math.clz32(1), 31);
// 00000000000000000000000000000100
assert.strictEqual(Math.clz32(4), 29);
// 00000000000000000000001111101000
assert.strictEqual(Math.clz32(1000), 22);

;__ce.end(undefined);
