/*---
description: yantra es5/Math/cbrt.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
assert(Number.isNaN(Math.cbrt()));
assert(Number.isNaN(Math.cbrt(undefined)));
assert.strictEqual(Math.cbrt(null), 0);
assert.strictEqual(Math.cbrt(0), 0);
assert.strictEqual(Math.cbrt(""), 0);
assert(Number.isNaN(Math.cbrt("abcd")));
assert.doubleEqual(Math.cbrt("1.2"), 1.0626585691826111);
assert.doubleEqual(Math.cbrt(" 1.2"), 1.0626585691826111);
assert.strictEqual(Math.cbrt(-1), -1);
assert.strictEqual(Math.cbrt(1), 1);
assert.strictEqual(Math.cbrt(Infinity), Infinity);
assert.strictEqual(Math.ceil(Math.cbrt(64)), 4);
//assert.strictEqual(Math.cbrt(64), 4);


;__ce.end(undefined);
