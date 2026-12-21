/*---
description: duk bug/test-bug-call-valstack-segfault-gh107.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  https://github.com/svaarala/duktape/issues/107
 */

/*===
still here
===*/

function test() {
    Function().apply(1,Array(10000));
    print('still here');
}

test();


;__ce.end("still here\n");
