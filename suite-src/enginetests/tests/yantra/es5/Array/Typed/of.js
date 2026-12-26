/*---
description: yantra es5/Array/Typed/of.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// let uint16 = Int16Array.of('10', '20', '30', '40', '50');
let uint16 = Int8Array.of('10', '20', '30', '40', '50');

assert.strictEqual([10, 20, 30, 40, 50].toString(), uint16.toString());
// expected output: Int16Array [10, 20, 30, 40, 50]
;__ce.end(undefined);
