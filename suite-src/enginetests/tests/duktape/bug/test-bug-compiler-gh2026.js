/*---
description: duk bug/test-bug-compiler-gh2026.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
A
B
===*/

print('A');
Object.defineProperty(Array.prototype, 0, { set: function () {} });
print('B');
eval("function\u0009\u2029w(\u000c)\u00a0{\u000d};");


;__ce.end("A\nB\n");
