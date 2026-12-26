/*---
description: yantra es5/Array/some.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
const isBelowThreshold = (currentValue) => currentValue < 10;

const array1 = [1, 30, 39, 29, 10, 13];

assert.strictEqual(array1.some(isBelowThreshold), true);
;__ce.end(undefined);
