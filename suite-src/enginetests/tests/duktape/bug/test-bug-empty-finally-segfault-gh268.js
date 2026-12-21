/*---
description: duk bug/test-bug-empty-finally-segfault-gh268.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Try-catch regression in master, GH-268.
 */

/*===
still here
===*/

/* For the bug to be triggered, the function being compiled must not contain
 * any constants and the try-finally must not have a catch clause.
 */
eval('try {} finally {}');
print('still here');


;__ce.end("still here\n");
