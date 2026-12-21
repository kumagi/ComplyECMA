/*---
description: duk bug/test-bug-strcomp.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
false
false
true
===*/

print('' === 'foo');
print('' > 'foo');
print('' < 'foo');


;__ce.end("false\nfalse\ntrue\n");
