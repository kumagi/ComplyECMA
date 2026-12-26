/*---
description: yantra es6/Syntax/coalesce/index.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = null;

var b = 1;

function add() {
    b++;
    return b;
}
var n = a?.[add()];
assert.strictEqual(undefined, n);
assert.strictEqual(1, b);
;__ce.end(undefined);
