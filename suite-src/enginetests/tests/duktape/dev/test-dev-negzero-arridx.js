/*---
description: duk dev/test-dev-negzero-arridx.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  The number -0 is accepted as an "array index" and triggers exotic .length
 *  behavior because ToString(-0) == "0" which is in canonical form and thus a
 *  valid array index.
 *
 *  The string "-0" does *not* trigger the exotic behavior because it's not in
 *  canonical form.  Same goes for "+0".
 */

/*===
1 ["foo"]
1 ["foo"]
0 []
0 []
===*/

function test() {
    var arr;

    arr = [];
    arr[-0] = 'foo';
    print(arr.length, JSON.stringify(arr));

    arr = [];
    arr['0'] = 'foo';
    print(arr.length, JSON.stringify(arr));

    arr = [];
    arr['+0'] = 'foo';
    print(arr.length, JSON.stringify(arr));

    arr = [];
    arr['-0'] = 'foo';
    print(arr.length, JSON.stringify(arr));
}

test();


;__ce.end("1 [\"foo\"]\n1 [\"foo\"]\n0 []\n0 []\n");
