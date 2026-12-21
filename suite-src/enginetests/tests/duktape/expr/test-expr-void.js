/*---
description: duk expr/test-expr-void.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  'void' operator (E5 Section 11.4.2).
 */

/*===
456
undefined
===*/

print(eval('123; 456;'));

/* latter expression generates an 'undefined' implicit return value */
print(eval('123; void 456;'));


;__ce.end("456\nundefined\n");
