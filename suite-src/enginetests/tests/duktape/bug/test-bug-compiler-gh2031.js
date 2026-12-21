/*---
description: duk bug/test-bug-compiler-gh2031.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
A
B
ReferenceError
===*/

try {
    print('A');
    Object.defineProperty(Array.prototype, 0, { set : function ( ) { } } ) ;
    print('B');
    eval('var x; for (x++ in [0,1]) {}');
    print('done');
} catch (e) {
    print(e.name);
}


;__ce.end("A\nB\nReferenceError\n");
