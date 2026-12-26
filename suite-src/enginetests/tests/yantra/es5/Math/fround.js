/*---
description: yantra es5/Math/fround.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
assert(Number.isNaN(Math.fround()));
assert(Number.isNaN(Math.fround(undefined)));
assert.strictEqual(Math.fround(null), 0);
assert.strictEqual(Math.fround(0), 0);
assert.strictEqual(Math.fround(""), 0);
assert(isNaN(Math.fround("abcd")));
assert.doubleEqual(Math.fround("1.2"), 1.2000000476837158);
assert.doubleEqual(Math.fround(" 1.2"), 1.2000000476837158);
assert.strictEqual(Math.fround(Infinity), Infinity);
assert.doubleEqual(Math.fround(5.5), 5.5);
assert.doubleEqual(Math.fround(5.05), 5.050000190734863);
assert.strictEqual(Math.fround(5), 5);
assert.doubleEqual(Math.fround(-5.05), -5.050000190734863);

;__ce.end(undefined);
