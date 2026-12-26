/*---
description: yantra es5/Math/random.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/

function getRandomInt(max) {
    return Math.floor(Math.random() * Math.floor(max));
}
assert(getRandomInt(3) in [0, 1, 2] );
assert.strictEqual(getRandomInt(1),0);
var val = Math.random();
assert(0 < val);
assert(1 > val)

;__ce.end(undefined);
