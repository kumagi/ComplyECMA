/*---
description: duk bi-string/test-bi-string-trim-180e.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
5
===*/

// U+180E is no longer white space in Unicode, so trim() should not remove it.
print('\u180efoo\u180e'.trim().length);


;__ce.end("5\n");
