/*---
description: yantra es5/Array/join.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
const elements = ['Fire', 'Air', 'Water'];

assert.strictEqual(elements.join(), "Fire,Air,Water");
assert.strictEqual(elements.join(""), "FireAirWater");
assert.strictEqual(elements.join(";"), "Fire;Air;Water");
;__ce.end(undefined);
