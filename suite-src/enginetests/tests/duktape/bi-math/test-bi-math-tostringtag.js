/*---
description: duk bi-math/test-bi-math-tostringtag.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
Math
false false true
===*/

var pd;

print(Math[Symbol.toStringTag]);
pd = Object.getOwnPropertyDescriptor(Math, Symbol.toStringTag);
print(pd.writable, pd.enumerable, pd.configurable);


;__ce.end("Math\nfalse false true\n");
