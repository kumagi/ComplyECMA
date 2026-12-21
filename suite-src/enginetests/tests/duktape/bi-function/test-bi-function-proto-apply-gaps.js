/*---
description: duk bi-function/test-bi-function-proto-apply-gaps.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Gaps in .apply() args array.
 */

/*===
undefined undefined
undefined undefined
undefined undefined
string foo
undefined undefined
===*/

function test() {
    function f(a,b,c,d,e) {
        print(typeof a, a);
        print(typeof b, b);
        print(typeof c, c);
        print(typeof d, d);
        print(typeof e, e);
    }

    var args = [];
    args.length = 10;
    args[3] = 'foo';

    f.apply(null, args);
}

test();


;__ce.end("undefined undefined\nundefined undefined\nundefined undefined\nstring foo\nundefined undefined\n");
