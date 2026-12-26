/*---
description: yantra es5/Syntax/Operators/this.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = Function("return this")();
assert.strictEqual(a, undefined);
;__ce.end(undefined);
