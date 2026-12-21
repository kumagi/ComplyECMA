/*---
description: duk dev/test-dev-assign-eval-order-3.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Comma expression as LHS.
 */

/*===
2
0
===*/

function test() {
    var a = [];
    var b = [];
    var a_orig = a;
    var b_orig = b;

    /* Assignment must go to a_orig */
    (b = a), b[1] = 123;
    print(a_orig.length);
    print(b_orig.length);
}

test();


;__ce.end("2\n0\n");
