/*---
description: yantra es6/Syntax/generators/return.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function* g() {
    yield 1;
    yield 2;
    return yield 3;
}

var a = Array.from(g());
assert.strictEqual(a.toString(), "1,2,3");
;__ce.end(undefined);
