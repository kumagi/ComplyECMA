/*---
description: duk bug/test-bug-array-slice-end.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
3,4,5
3,4,5
===*/

/* Broken at some point: end would not default to 'length' */

print([1,2,3,4,5].slice(2));
print([1,2,3,4,5].slice(2, 5));


;__ce.end("3,4,5\n3,4,5\n");
