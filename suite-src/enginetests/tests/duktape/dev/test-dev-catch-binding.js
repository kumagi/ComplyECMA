/*---
description: duk dev/test-dev-catch-binding.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
123
foo
123
===*/

function foo(e) {
    print(e);

    try {
        throw 'foo'
    } catch (e) {
        print(e);
    }

    print(e);
}

foo(123);


;__ce.end("123\nfoo\n123\n");
