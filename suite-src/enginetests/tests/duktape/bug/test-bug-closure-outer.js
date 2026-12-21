/*---
description: duk bug/test-bug-closure-outer.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
y 2
x 1
===*/

/* This had a bug at some point. */

function f(x) {
    return function(y) {
        print('y', y);
        print('x', x);
    }
}

f(1)(2);


;__ce.end("y 2\nx 1\n");
