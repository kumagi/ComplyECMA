/*---
description: duk bi-regexp/test-bi-regexp-tostring-generic.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
/undefined/undefined
===*/

print(RegExp.prototype.toString.call(Math.cos));


;__ce.end("/undefined/undefined\n");
