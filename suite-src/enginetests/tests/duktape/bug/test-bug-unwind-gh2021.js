/*---
description: duk bug/test-bug-unwind-gh2021.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  https://github.com/svaarala/duktape/issues/2021
 */

/*===
error
===*/

function basicTest() {
    function test(x) {
        t = new basicTest( 'i' );
    }
    var values = [];
    var i;
    test(values [0]);
}

try {
    basicTest();
    print('success');
} catch (e) {
    // Ignore specific error, expectation is to run out of
    // call stack.
    print('error');
}


;__ce.end("error\n");
