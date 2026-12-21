/*---
description: duk bug/test-bug-json-reviver-array-recursion.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  https://github.com/svaarala/duktape/issues/2338
 */

/*===
RangeError
===*/

function b() {
    a = Array(3);
    this[2] = a;
}
try {
    JSON.parse("[1, 2, []]", b);
} catch (e) {
    print(e.name);
}


;__ce.end("RangeError\n");
