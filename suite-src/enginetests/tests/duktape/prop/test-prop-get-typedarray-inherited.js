/*---
description: duk prop/test-prop-get-typedarray-inherited.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
123
===*/

var u8 = new Uint8Array(10);
var child = Object.create(u8);
u8[5] = 123;
print(child[5]);


;__ce.end("123\n");
