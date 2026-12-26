/*---
description: yantra es5/Math/atan2.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function calcAngleDegrees(x, y) {
    return Math.atan2(y, x) * 180 / Math.PI;
}
assert(Number.isNaN(Math.atan2()));
assert(Number.isNaN(Math.atan2(undefined)));
assert(isNaN(Math.atan2(null)));
assert(isNaN(Math.atan2(0)));
assert(isNaN(Math.atan2("")));
assert(isNaN(Math.atan2("abcd")));
assert(isNaN(Math.atan2("1.2")));
assert(isNaN(Math.atan2(" 1.2")));
assert.strictEqual(calcAngleDegrees(5, 5), 45);
assert.strictEqual(calcAngleDegrees(10, 10), 45);
assert.strictEqual(calcAngleDegrees(0, 10), 90);
;__ce.end(undefined);
