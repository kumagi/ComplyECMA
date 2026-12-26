/*---
description: yantra es6/Syntax/coalesce/call.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = {};

var b = 1;

function add() {
    b++;
    return b;
}

assert.strictEqual(undefined, a?.method?.(add()));
assert.strictEqual(1, b);

assert.strictEqual(undefined, a.method?.(add()));
assert.strictEqual(1, b);
;__ce.end(undefined);
