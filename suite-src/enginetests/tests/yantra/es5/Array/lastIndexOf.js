/*---
description: yantra es5/Array/lastIndexOf.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
const elements = [1,2,1,2,1,1,2,2,1,2];

const i = elements.lastIndexOf(1);
assert.strictEqual(elements.length - 2, i);
assert.strictEqual(elements.lastIndexOf(4), -1);
assert.strictEqual([].lastIndexOf(4), -1);
assert.strictEqual([1].lastIndexOf(4), -1);
;__ce.end(undefined);
