/*---
description: duk dev/test-dev-str-characcess-2.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
70
111
111
70
111
111
===*/

var text = 'Foo';

print(text.charCodeAt(0));
print(text.charCodeAt(1));
print(text.charCodeAt(2));

print(text.charCodeAt("0"));
print(text.charCodeAt("1"));
print(text.charCodeAt("2"));


;__ce.end("70\n111\n111\n70\n111\n111\n");
