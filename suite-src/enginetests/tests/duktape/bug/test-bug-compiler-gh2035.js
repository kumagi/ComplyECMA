/*---
description: duk bug/test-bug-compiler-gh2035.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
A
B
===*/

print('A');
Object.defineProperty(Array.prototype, 2, { get : Math.random, set : function f ( ) { } } ) ;
print('B');
eval ( "function\u0009\u2029w(\u000C)\u00A0{\u000D};" ) ;


;__ce.end("A\nB\n");
