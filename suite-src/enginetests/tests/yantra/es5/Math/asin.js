/*---
description: yantra es5/Math/asin.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
assert(Number.isNaN(Math.asin()));
assert(Number.isNaN(Math.asin(undefined)));
assert.strictEqual(Math.asin(null), 0);
assert.strictEqual(Math.asin(0), 0);
assert.strictEqual(Math.asin(""), 0);
assert(isNaN(Math.asin("abcd")));
assert(isNaN(Math.asin("1.2")));
assert(isNaN(Math.asin(" 1.2")));
assert.strictEqual(Math.asin(6 / 10), 0.6435011087932844);
assert(isNaN(Math.asin(5/3)));
;__ce.end(undefined);
