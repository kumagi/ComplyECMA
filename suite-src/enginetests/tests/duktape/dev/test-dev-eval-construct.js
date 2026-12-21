/*---
description: duk dev/test-dev-eval-construct.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
TypeError
===*/

try {
    new eval('print(1+2)');
} catch (e) {
    print(e.name);
}


;__ce.end("TypeError\n");
