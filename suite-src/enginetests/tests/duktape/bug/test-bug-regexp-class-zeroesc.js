/*---
description: duk bug/test-bug-regexp-class-zeroesc.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  https://github.com/svaarala/duktape/issues/122
 */

/*===
true
true
===*/

function test() {
    var re1 = /\0/;
    print(re1.test('\u0000'));

    var re2 = /[\0]/;
    print(re2.test('\u0000'));
}

test();


;__ce.end("true\ntrue\n");
