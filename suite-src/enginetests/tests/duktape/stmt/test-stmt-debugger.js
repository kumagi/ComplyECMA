/*---
description: duk stmt/test-stmt-debugger.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Debugger statement (E5 Section 12.15).
 */

/*===
before
after
===*/

/* If a debugger is not present or active, this statement
 * should have no observable effect.
 */

print("before");
debugger;
print("after");


;__ce.end("before\nafter\n");
