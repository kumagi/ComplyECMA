/*---
description: yantra es6/Syntax/function/default-parameters.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function a(b = 2) {
    return b;
}

assert.strictEqual(a(), 2);
assert.strictEqual(a(1), 1);

var b = {};
b[b["A"] = 1] = "A";

assert.strictEqual(b[1], "A");
assert.strictEqual(b["A"], 1);
;__ce.end(undefined);
