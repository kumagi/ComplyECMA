/*---
description: yantra es6/Syntax/generators/try-finally.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/

let a = 1;

function* g1(n) {
    try {
        yield 1;
        return n + 1;
    } finally {
        a++;
    }
}

var b = Array.from(g1());

assert.strictEqual(a, 2);
;__ce.end(undefined);
