/*---
description: yantra es6/Syntax/generators/try.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function t() {
    throw new Error("1");
}

function* g1(n) {
    try {
        yield 1;
        t();
    } catch(e) {
        yield 2;
    }
}

var a = [];
for (var i of g1(5)) {
    a.push(i);
}

assert.strictEqual("1,2", a.toString());
;__ce.end(undefined);
