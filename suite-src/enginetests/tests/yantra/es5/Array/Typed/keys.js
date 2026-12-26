/*---
description: yantra es5/Array/Typed/keys.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
const uint8 = new Int8Array([10, 20, 30, 40, 50]);
const keys = uint8.keys();

keys.next();
keys.next();

assert.strictEqual(2, keys.next().value);
// expected output: 2
;__ce.end(undefined);
