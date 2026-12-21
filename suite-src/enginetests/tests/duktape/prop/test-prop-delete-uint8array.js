/*---
description: duk prop/test-prop-delete-uint8array.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
false
false
false
true
true
false
false
true
true
true
===*/

var u8 = new Uint8Array(5);
print(delete u8[0]);
print(delete u8[-0]);
print(delete u8['0']);
print(delete u8['-0']);
print(delete u8['+0']);
print(delete u8[4]);
print(delete u8['4']);
print(delete u8['4.0']);
print(delete u8['4.1']);
print(delete u8[5]);


;__ce.end("false\nfalse\nfalse\ntrue\ntrue\nfalse\nfalse\ntrue\ntrue\ntrue\n");
