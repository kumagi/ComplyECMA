/*---
description: yantra es5/Math/floor.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
assert(Number.isNaN(Math.floor()));
assert(Number.isNaN(Math.floor(undefined)));
assert.strictEqual(Math.floor(null), 0);
assert.strictEqual(Math.floor(0), 0);
assert.strictEqual(Math.floor(""), 0);
assert(Number.isNaN(Math.floor("abcd")));
assert.strictEqual(Math.floor("1.2"), 1);
assert.strictEqual(Math.floor(" 1.2"), 1);
;__ce.end(undefined);
