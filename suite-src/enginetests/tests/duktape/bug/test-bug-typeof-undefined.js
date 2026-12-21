/*---
description: duk bug/test-bug-typeof-undefined.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
string
undefined
===*/

/* For an UnresolvableReference, typeof should still return a string
 * value "undefined".  (Current implementation returns an undefined
 * value.)
 */

var t = typeof foo;   // UnresolvableReference
print(typeof t);
print(t);


;__ce.end("string\nundefined\n");
