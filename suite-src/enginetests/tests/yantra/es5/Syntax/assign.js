/*---
description: yantra es5/Syntax/assign.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = {
    b: 1
};

assert.strictEqual(3, (a.b = 3));

;__ce.end(undefined);
