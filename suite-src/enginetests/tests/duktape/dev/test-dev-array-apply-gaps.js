/*---
description: duk dev/test-dev-array-apply-gaps.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  From: http://www.2ality.com/2012/06/dense-arrays.html
 */

/*===
sparse array
,,
3
undefined
false
dense array trick
,,
3
undefined
true
0 undefined
1 undefined
2 undefined
0,1,2
apply trick
0,1,2
3
0
true
0 0
1 1
2 2
0,1,2
===*/

function test() {
    var arr;

    print('sparse array');
    arr = new Array(3);
    print(arr);
    print(arr.length);
    print(arr[0]);
    print('0' in arr);
    arr.forEach(function (v, i) { print(i, v); });

    print('dense array trick');
    arr = Array.apply(null, Array(3));
    print(arr);
    print(arr.length);
    print(arr[0]);
    print('0' in arr);
    arr.forEach(function (v, i) { print(i, v); });
    print(arr.map(function (v, i) { return i; }));

    print('apply trick');
    arr = Array.apply(null, Array(3)).map(Function.prototype.call.bind(Number));
    print(arr);
    print(arr.length);
    print(arr[0]);
    print('0' in arr);
    arr.forEach(function (v, i) { print(i, v); });
    print(arr.map(function (v, i) { return i; }));
}

test();


;__ce.end("sparse array\n,,\n3\nundefined\nfalse\ndense array trick\n,,\n3\nundefined\ntrue\n0 undefined\n1 undefined\n2 undefined\n0,1,2\napply trick\n0,1,2\n3\n0\ntrue\n0 0\n1 1\n2 2\n0,1,2\n");
