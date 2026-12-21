/*---
description: duk bi-function/test-bi-function-proto-call-hugeargs.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
f0 called
callthis arg-0 arg-1 arg-2
500000
arg-499998
arg-499999
undefined
===*/

function test() {
    function f0(a, b, c) {
        print('f0 called');
        print(this, a, b, c);
        print(arguments.length);
        print(arguments[499998]);
        print(arguments[499999]);
        print(arguments[500000]);
    }

    var args = [];
    while (args.length < 500000) {
        args.push('arg-' + args.length);
    }

    args.unshift('callthis');

    // Call .call() via .apply() to ensure huge argument count makes it.
    f0.call.apply(f0, args);
}

test();


;__ce.end("f0 called\ncallthis arg-0 arg-1 arg-2\n500000\narg-499998\narg-499999\nundefined\n");
