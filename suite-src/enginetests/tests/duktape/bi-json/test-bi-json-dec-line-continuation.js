/*---
description: duk bi-json/test-bi-json-dec-line-continuation.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
"This is a \
line continuation."
This is a line continuation.
SyntaxError
===*/

/* Line continuation is not allowed for JSON strings. */

try {
    var str = '"This is a \\\nline continuation."';
    print(str);
    print(eval(str));
    print(JSON.parse(str));
} catch (e) {
    print(e.name);
}


;__ce.end("\"This is a \\\nline continuation.\"\nThis is a line continuation.\nSyntaxError\n");
