/*---
description: yantra es5/Array/indexOf.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
const a = ["a", "b", "c", 2, 3];

assert.strictEqual(1, a.indexOf("b"));
assert.strictEqual(3, a.indexOf(2));
assert.strictEqual(-1, a.indexOf());
;__ce.end(undefined);
