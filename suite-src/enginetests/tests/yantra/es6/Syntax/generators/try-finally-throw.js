/*---
description: yantra es6/Syntax/generators/try-finally-throw.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function t() {
    throw new Error("1");
}

let f = 1;

function* g1(n) {
    try {
        yield 1;
        t();
    } finally {
        f++;
    }
}

try {
    var a = Array.from(g1(5));

    assert.strictEqual("1,2", a.toString());
} catch (e) {
}

assert.strictEqual(f, 2);
;__ce.end(undefined);
