/*---
description: duk prop/test-prop-delete-string-object.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
false
false
false
false
true
true
false
false
===*/

var S = new String('foo\ucafe');
print(delete S.length);
print(delete S[0]);
print(delete S[-0]);
print(delete S['0']);
print(delete S['-0']);
print(delete S['+0']);
print(delete S[2]);
print(delete S[3]);


;__ce.end("false\nfalse\nfalse\nfalse\ntrue\ntrue\nfalse\nfalse\n");
