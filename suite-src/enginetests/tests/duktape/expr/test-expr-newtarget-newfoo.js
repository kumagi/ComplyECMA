/*---
description: duk expr/test-expr-newtarget-newfoo.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
SyntaxError
===*/

try {
    eval('new (function test() { print(typeof new.foo); })');
} catch (e) {
    print(e.name);
}


;__ce.end("SyntaxError\n");
