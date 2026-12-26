/*---
description: yantra es5/Objects/Object/getPrototypeOf.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = [1];
var p = Object.getPrototypeOf(a);
assert.strictEqual(p, Array.prototype);

;__ce.end(undefined);
