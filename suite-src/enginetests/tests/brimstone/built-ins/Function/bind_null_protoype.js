/*---
description: brimstone built-ins/Function/bind_null_protoype.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

// Create function with a null prototype
function f() {}
Object.setPrototypeOf(f, null);

// Bind should preserve the null prototype
const boundFunction = Function.prototype.bind.call(f, null);
assert.sameValue(Object.getPrototypeOf(boundFunction), null);