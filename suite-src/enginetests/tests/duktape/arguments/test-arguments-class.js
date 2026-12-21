/*---
description: duk arguments/test-arguments-class.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Arguments [[Class]].
 */

/*===
[object Arguments]
===*/

function args_class() {
    return arguments;
}

print("" + args_class());


;__ce.end("[object Arguments]\n");
