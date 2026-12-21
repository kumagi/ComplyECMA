/*---
description: duk lex/test-lex-line-continuation.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
"This is a \
line continuation."
This is a line continuation.
===*/

/* Line continuation inside a string. */

var str;

str = '"This is a \\\nline continuation."';
print(str);
print(eval(str));


;__ce.end("\"This is a \\\nline continuation.\"\nThis is a line continuation.\n");
