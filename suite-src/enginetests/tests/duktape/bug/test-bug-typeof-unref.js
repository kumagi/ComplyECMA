/*---
description: duk bug/test-bug-typeof-unref.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
undefined
===*/

/* 'x' does not resolve, should not cause a ReferenceError but
 * an "undefined" typeof.  E5 Section 11.4.3, step 2.a.
 *
 * This was broken at some point.
 */

print(typeof x);


;__ce.end("undefined\n");
