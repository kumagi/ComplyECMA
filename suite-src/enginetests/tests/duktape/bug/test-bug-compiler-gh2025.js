/*---
description: duk bug/test-bug-compiler-gh2025.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
A
B
===*/

var j;
var str;
print('A');
Object.defineProperty(Array.prototype, "0", { set: function () {}, configurable: true });
print('B');
eval( 'for (j in this){\nstr+=j;\n}' );


;__ce.end("A\nB\n");
