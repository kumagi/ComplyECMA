/*---
description: duk bi-string/test-bi-string-proto-replace-empty.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
// Cover empty search pattern and empty input.

/*===
foo
xfoo
fo
fxo
===*/

print('foo'.replace('', ''));
print('foo'.replace('', 'x'));
print('foo'.replace('o', ''));
print('foo'.replace('o', 'x'));


;__ce.end("foo\nxfoo\nfo\nfxo\n");
