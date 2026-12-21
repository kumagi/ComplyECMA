/*---
description: duk bug/test-bug-compiler-gh2036.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
A
B
===*/

print('A');
Object.defineProperty(Array.prototype, 0, { get : Math.asin, set : function f( ) { } });
print('B');
eval('([ 123 ] / 2)');


;__ce.end("A\nB\n");
