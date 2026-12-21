/*---
description: duk bug/test-bug-switch-code-before-case.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Any code before a case block must be rejected.
 */

/*===
SyntaxError
===*/

try {
    eval('switch (2) { print("hello"); case 2: print("match 2"); }');
} catch (e) {
    print(e.name);
}


;__ce.end("SyntaxError\n");
