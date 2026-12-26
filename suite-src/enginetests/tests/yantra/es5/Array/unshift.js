/*---
description: yantra es5/Array/unshift.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
const a = [1, 2, 3];

assert.strictEqual(a.unshift(4, 5), 5);
assert.strictEqual("4,5,1,2,3", a.toString());
;__ce.end(undefined);
