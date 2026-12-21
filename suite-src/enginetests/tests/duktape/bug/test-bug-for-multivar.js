/*---
description: duk bug/test-bug-for-multivar.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
1 2
===*/

/* This broke at some point. */

for (var a=1, b=2; ; ) { print(a,b); break; }


;__ce.end("1 2\n");
