/*---
description: duk dev/test-dev-add-prec.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Addition precedence test.
 */

/*===
3foo34
===*/

/* This is equivalent to: (((1 + 2) + 'foo') + 3) + 4 === "3foo34" */

print(1 + 2 + 'foo' + 3 + 4);


;__ce.end("3foo34\n");
