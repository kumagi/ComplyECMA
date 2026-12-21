/*---
description: duk bug/test-bug-unary-plus-inplace-modify.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
NaN
foo
===*/

function test() {
    var foo = 'foo';

    print(+foo);
    print(foo);
}

test();


;__ce.end("NaN\nfoo\n");
