/*---
description: yantra es5/Array/filter.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
const a = ["a", "b", "c", 2, 3];
const f = a.filter((x) => typeof x === "number");
assert.strictEqual("2,3", f.join());
;__ce.end(undefined);
