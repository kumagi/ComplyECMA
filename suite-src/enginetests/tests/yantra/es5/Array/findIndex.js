/*---
description: yantra es5/Array/findIndex.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
const a = ["a", "b", "c", 2, 3];
const first = a.findIndex((x) => typeof x === "number");
assert.strictEqual(3, first);
assert.strictEqual(-1, a.findIndex((x) => typeof x === "function"));
;__ce.end(undefined);
