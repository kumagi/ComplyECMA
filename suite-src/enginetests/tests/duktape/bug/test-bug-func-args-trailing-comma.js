/*---
description: duk bug/test-bug-func-args-trailing-comma.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
SyntaxError
===*/

try {
    eval("print(1,2,)");
} catch (e) {
    print(e.name);
}


;__ce.end("SyntaxError\n");
