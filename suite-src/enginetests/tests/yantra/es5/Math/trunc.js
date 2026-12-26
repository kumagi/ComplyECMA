/*---
description: yantra es5/Math/trunc.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
assert(Number.isNaN(Math.trunc()));
assert(Number.isNaN(Math.trunc(undefined)));
assert.strictEqual(Math.trunc(null), 0);
assert.strictEqual(Math.trunc(0), 0);
assert.strictEqual(Math.trunc(""), 0);
assert(Number.isNaN(Math.trunc("abcd")));
assert.strictEqual(Math.trunc("1.2"), 1);
assert.doubleEqual(Math.trunc(" 1.2"), 1);
assert.strictEqual(Math.trunc(Infinity), Infinity);
assert.strictEqual(Math.trunc(13.37), 13);
assert.strictEqual(Math.trunc(42.84), 42);
assert.strictEqual(Math.trunc(0.123), 0);
assert.strictEqual(Math.trunc(-0.123), -0);
;__ce.end(undefined);
