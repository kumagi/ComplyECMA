/*---
description: duk bug/test-bug-props-asize-gh2023-2.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  https://github.com/svaarala/duktape/issues/2023
 *
 *  Modified variant.
 */

/*===
===*/

var input = [];
input[65536] = 0;
var output = input.map(Math.cos);


;__ce.end("");
