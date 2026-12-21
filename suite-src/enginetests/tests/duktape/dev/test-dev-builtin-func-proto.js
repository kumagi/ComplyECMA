/*---
description: duk dev/test-dev-builtin-func-proto.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Built-in functions internal prototype is required to be the initial
 *  Function.prototype.  This prevents Duktape/C functions from having
 *  an intermediate prototype providing a virtual 'length', at least for
 *  built-in functions.
 */

/*===
true
===*/

print(Object.getPrototypeOf(Math.cos) === Function.prototype);


;__ce.end("true\n");
