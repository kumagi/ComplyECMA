/*---
description: duk misc/test-misc-prepost-incdec-order.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Evaluation order of pre/post increment and decrement.
 */

/*===
1 1 3 3 3 1
===*/

x = 1;
print(x, x++, ++x, x, x--, --x);


;__ce.end("1 1 3 3 3 1\n");
