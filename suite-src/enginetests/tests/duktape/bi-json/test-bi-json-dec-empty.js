/*---
description: duk bi-json/test-bi-json-dec-empty.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
SyntaxError
SyntaxError
===*/

/* Empty or pure white space is a SyntaxError. */

try {
    print(JSON.parse(''));
} catch (e) {
    print(e.name);
}

try {
    print(JSON.parse(' \n\r\t'));
} catch (e) {
    print(e.name);
}


;__ce.end("SyntaxError\nSyntaxError\n");
