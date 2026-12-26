/*---
description: yantra es5/Objects/Object/assign.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var target = { a: 1, b: 2 };
var source = { b: 4, c: 5 };

var returnedTarget = Object.assign(target, source);

assert.strictEqual(returnedTarget.a, 1);
assert.strictEqual(returnedTarget.b, 4);
assert.strictEqual(returnedTarget.c, 5);

;__ce.end(undefined);
