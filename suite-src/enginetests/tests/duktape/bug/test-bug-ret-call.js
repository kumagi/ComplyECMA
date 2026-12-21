/*---
description: duk bug/test-bug-ret-call.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
A
===*/

/* This was broken at some point, returning 65 (argument) instead of
 * desired value, string "A".
 */

function f(x) {
    return String.fromCharCode(x);
}

print(f(65));


;__ce.end("A\n");
