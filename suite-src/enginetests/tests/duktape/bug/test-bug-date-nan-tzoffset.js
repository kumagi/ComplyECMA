/*---
description: duk bug/test-bug-date-nan-tzoffset.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
NaN
===*/

var d = new Date(NaN);
print(d.getTimezoneOffset());


;__ce.end("NaN\n");
