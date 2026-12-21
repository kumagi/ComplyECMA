/*---
description: duk bug/test-bug-numconv-expxflow.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
Infinity
===*/

/* Exponent overflow/underflow test; caused some valgrind issues. */

function buildNumber(exp) {
    var t;

    t = '1';
    while (exp-- > 0) { t += '0'; }
    return t;
}

function expOverflowUnderflowTest() {
    var str, radix, val;

    radix = 2;

    str = buildNumber(1024);
    val = parseInt(str, radix);
    print(val);
}

expOverflowUnderflowTest();


;__ce.end("Infinity\n");
