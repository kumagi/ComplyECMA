/*---
description: yantra es5/Syntax/assign-var.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
a = {};
var c = a.b = function () {
    return 5;
}

assert.strictEqual(5, a.b());
;__ce.end(undefined);
