/*---
description: duk dev/test-dev-set-arraylength-negzero.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
0
===*/

function test() {
    var arr = [ 'foo', 'bar', 'quux' ];
    arr.length = -0;
    print(arr.length);
}

test();


;__ce.end("0\n");
