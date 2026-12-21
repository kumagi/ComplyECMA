/*---
description: duk bi-number/test-bi-number-parsefloat.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
function
true
object
true
false
true
===*/

print(typeof Number.parseFloat);
print(Number.parseFloat === parseFloat);
var pd = Object.getOwnPropertyDescriptor(Number, 'parseFloat');
print(typeof pd);
print(pd.writable);
print(pd.enumerable);
print(pd.configurable);


;__ce.end("function\ntrue\nobject\ntrue\nfalse\ntrue\n");
