/*---
description: duk dev/test-dev-func-length-prop.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
0
2
===*/

function f1() {}
function f2(x,y) {};

print(f1.length);
print(f2.length);


;__ce.end("0\n2\n");
