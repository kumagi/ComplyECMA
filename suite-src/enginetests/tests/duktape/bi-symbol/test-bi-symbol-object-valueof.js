/*---
description: duk bi-symbol/test-bi-symbol-object-valueof.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
symbol
object
symbol
true
===*/

var symbol = Symbol('foo');
print(typeof symbol);
var object = Object(symbol);
print(typeof object);
var value = object.valueOf();
print(typeof value);
print(symbol === value);


;__ce.end("symbol\nobject\nsymbol\ntrue\n");
