/*---
description: duk bi-object/test-bi-object-preventextensions-nonobject.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
// Non-object argument is returned as is.

/*===
123
===*/

var res = Object.freeze(123);
print(res);


;__ce.end("123\n");
