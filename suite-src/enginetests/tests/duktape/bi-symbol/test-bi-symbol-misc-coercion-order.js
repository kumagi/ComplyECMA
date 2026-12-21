/*---
description: duk bi-symbol/test-bi-symbol-misc-coercion-order.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
String(P)
Symbol(Symbol.toPrimitive)
toString
valueOf
TypeError
Number(P)
Symbol(Symbol.toPrimitive)
valueOf
toString
TypeError
===*/

var P = new Proxy({}, {
    get: function (a,b,c) { console.log(String(b)); return void 0; }
});

print('String(P)');
try {
    print(String(P));
} catch (e) {
    print(e.name);
}

print('Number(P)');
try {
    print(Number(P));
} catch (e) {
    print(e.name);
}


;__ce.end("String(P)\nSymbol(Symbol.toPrimitive)\ntoString\nvalueOf\nTypeError\nNumber(P)\nSymbol(Symbol.toPrimitive)\nvalueOf\ntoString\nTypeError\n");
