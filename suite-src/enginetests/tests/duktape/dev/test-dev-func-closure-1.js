/*---
description: duk dev/test-dev-func-closure-1.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
inner 1 2
===*/

function foo(x) {
    return function(y) {
        print('inner', x, y);
    }
}

foo(1)(2);


;__ce.end("inner 1 2\n");
