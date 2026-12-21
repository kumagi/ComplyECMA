/*---
description: duk bug/test-bug-unary-bitwise-not-inplace.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
-1
foo
===*/

function test() {
    var foo = 'foo';

    print(~foo);
    print(foo);
}

test();


;__ce.end("-1\nfoo\n");
