/*---
description: duk dev/test-dev-unicode-caseconv-basic.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
Foo
foo
FOO
===*/

text = 'Foo';

print(text);
print(text.toLowerCase());
print(text.toUpperCase());


;__ce.end("Foo\nfoo\nFOO\n");
