/*---
description: yantra es5/Array/reduce.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
assert.strictEqual("44", [1, , 3, 4].reduce(((pv, c) => pv + c + "")));
assert.strictEqual(8, [1, , 3, 4].reduce(((pv, c) => pv + c)));
assert.strictEqual("NaN34", [1, undefined , 3, 4].reduce(((pv, c) => pv + c + "")));
;__ce.end(undefined);
