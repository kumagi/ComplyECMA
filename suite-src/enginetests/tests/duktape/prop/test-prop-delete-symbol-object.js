/*---
description: duk prop/test-prop-delete-symbol-object.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
true
true
true
true
true
true
true
true
===*/

var S = Object(Symbol.for('foo'));
print(delete S.length);
print(delete S[0]);
print(delete S[-0]);
print(delete S['0']);
print(delete S['-0']);
print(delete S['+0']);
print(delete S[2]);
print(delete S[3]);


;__ce.end("true\ntrue\ntrue\ntrue\ntrue\ntrue\ntrue\ntrue\n");
