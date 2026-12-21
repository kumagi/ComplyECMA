/*---
description: duk bug/test-bug-isprototypeof-assert-gh1162.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Assert failure in Duktape 1.5.1
 *
 *  https://github.com/svaarala/duktape/issues/1162
 */

/*===
false
===*/

print(this.parseFloat.isPrototypeOf(this.Object.prototype));


;__ce.end("false\n");
