/*---
description: duk bug/test-bug-compiler-gh2033.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
A
B
===*/

print('A');
Object.defineProperty(Array.prototype, 0, { set : function( ) {} });
print('B');
eval('if (true) {} /foo/.test("foo")');


;__ce.end("A\nB\n");
