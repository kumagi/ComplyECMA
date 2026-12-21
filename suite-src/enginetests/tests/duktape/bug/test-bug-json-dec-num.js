/*---
description: duk bug/test-bug-json-dec-num.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
SyntaxError
===*/

/* The current number parser is a lenient approximation and will be fixed
 * when compliant number parsing is implemented.  This test case illustrates
 * one leniency example.
 */

try {
    print(JSON.parse('1.2.3'));
} catch (e) {
    print(e.name);
}


;__ce.end("SyntaxError\n");
