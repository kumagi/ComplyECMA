/*---
description: yantra es5/Array/includes.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
const a = ["a", "b", "c", 2, 3];

assert.strictEqual(true, a.includes("b"));
assert.strictEqual(true, a.includes(2));
assert.strictEqual(false, a.includes());
;__ce.end(undefined);
