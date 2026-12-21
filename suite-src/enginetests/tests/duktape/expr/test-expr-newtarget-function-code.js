/*---
description: duk expr/test-expr-newtarget-function-code.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
undefined
function
===*/

function test() {
    print(typeof new.target);
}

test();
new test();


;__ce.end("undefined\nfunction\n");
