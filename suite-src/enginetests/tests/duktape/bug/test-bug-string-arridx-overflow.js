/*---
description: duk bug/test-bug-string-arridx-overflow.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Bug testcase for duk_hstring arridx overflow handling.
 */

/*===
0
===*/

function test() {
    var arr = [];
    arr['7394299990'] = 1;  // not in 32-bit range, should not affect arr.length

    print(arr.length);
}

test();


;__ce.end("0\n");
