/*---
description: yantra es5/Math/sinh.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
assert(Number.isNaN(Math.sinh()));
assert(Number.isNaN(Math.sinh(undefined)));
assert.strictEqual(Math.sinh(null), 0);
assert.strictEqual(Math.sinh(0), 0);
assert.strictEqual(Math.sinh(""), 0);
assert(isNaN(Math.sinh("abcd")));
assert.doubleEqual(Math.sinh("1.2"), 1.5094613554121725);
assert.doubleEqual(Math.sinh(" 1.2"), 1.5094613554121725);
assert.strictEqual(Math.sinh(Infinity), Infinity);
assert.doubleEqual(Math.sinh(1), 1.1752011936438014);
assert.doubleEqual(Math.sinh(-1), -1.1752011936438014);
assert.doubleEqual(Math.sinh(2), 3.626860407847019);
;__ce.end(undefined);
