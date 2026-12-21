/*---
description: duk bi-object/test-bi-object-is.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Object.is()
 */

/*===
function true false true
2
true
false
false
true
true
0 0
1 1
2 2
3 3
4 4
5 5
6 6
7 7
8 8
9 9
10 10
11 11
12 12
===*/

function basicTest() {
    var pd = Object.getOwnPropertyDescriptor(Object, 'is');
    print(typeof pd.value, pd.writable, pd.enumerable, pd.configurable);
    print(Object.is.length);

    // SameValue speciality is to take zero sign into account and to compare
    // NaNs are true.
    print(Object.is(-0, -0));
    print(Object.is(-0, +0));
    print(Object.is(+0, -0));
    print(Object.is(+0, +0));
    print(Object.is(0/0, 0/0));

    var values = [
        undefined, null, true, false, -1/0, -0, 0, 1/0, 123,
        '', 'foo', {}, []
    ];
    values.forEach(function (v1, i1) {
        values.forEach(function (v2, i2) {
            var res = Object.is(i1, i2);
            if (res) {
                print(i1, i2);  // print true comparisons only
            }
        });
    });
}

basicTest();


;__ce.end("function true false true\n2\ntrue\nfalse\nfalse\ntrue\ntrue\n0 0\n1 1\n2 2\n3 3\n4 4\n5 5\n6 6\n7 7\n8 8\n9 9\n10 10\n11 11\n12 12\n");
