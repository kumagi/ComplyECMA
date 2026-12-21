/*---
description: duk bug/test-bug-regexp-only-backslash.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  RegExp created with a single backslash should cause a SyntaxError.
 *  For some reason it was parsed as a legit regexp at some point.
 */

/*===
SyntaxError
===*/

try {
    var re = new RegExp("\\");  // regexp with a single backslash
    print('never here');
} catch (e) {
    print(e.name);
}


;__ce.end("SyntaxError\n");
