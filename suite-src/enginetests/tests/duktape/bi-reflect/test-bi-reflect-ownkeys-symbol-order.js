/*---
description: duk bi-reflect/test-bi-reflect-ownkeys-symbol-order.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
7
300
100
500
700
200
400
600
===*/

var sym1 = Symbol();
var sym2 = Symbol();
var sym3 = Symbol();
var obj = {};
obj.foo = 100;
obj[sym1] = 200;
obj[3] = 300;
obj[sym2] = 400;
obj.quux = 500;
obj[sym3] = 600;
obj.baz = 700;

var keys = Reflect.ownKeys(obj);
print(keys.length);
keys.forEach(function (v) {
    print(obj[v]);
});


;__ce.end("7\n300\n100\n500\n700\n200\n400\n600\n");
