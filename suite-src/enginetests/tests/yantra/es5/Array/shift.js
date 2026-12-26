/*---
description: yantra es5/Array/shift.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = [, 1, 2];
assert.strictEqual(a.shift(), undefined);
assert.strictEqual(a.toString(), "1,2");

a = [1, , 3];
assert.strictEqual(a.shift(), 1);
assert.strictEqual(a.toString(), ",3");
;__ce.end(undefined);
