/*---
description: yantra es6/Syntax/generators/try-no-error.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function t() {
    
}

function* g1(n) {
    try {
        yield 1;
        t();
    } catch(e) {
        yield 2;
    }
}

var a = Array.from(g1(0));

assert.strictEqual('1', a.toString());
;__ce.end(undefined);
