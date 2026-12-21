/*---
description: duk bi-string/test-bi-string-proto-charcodeat.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
basic test
97
98
99
65
66
67
0
102
111
111
129
98
97
114
2047
113
117
117
120
4660
98
97
122
65244
120
121
122
65535
===*/

print('basic test');

function charCodeAtTest() {
    var str = new String('abcABC\u0000foo\u0081bar\u07ffquux\u1234baz\ufedcxyz\uffff');
    var i;

    for (i = 0; i < str.length; i++) {
        print(str.charCodeAt(i));
    }
}

charCodeAtTest();

/*===
oob test
-3 NaN
-2 NaN
-1 NaN
0 98
1 97
2 114
3 NaN
4 NaN
5 NaN
-Infinity NaN
Infinity NaN
NaN 98
===*/

print('oob test');

function outOfBoundsTest() {
    var str = new String('bar');
    var i;

    function pc(idx) {
        var c = str.charCodeAt(idx);
        print(idx, c);
    }

    for (i = -3; i < 6; i++) {
        pc(i);
    }

    pc(Number.NEGATIVE_INFINITY),
    pc(Number.POSITIVE_INFINITY),

    // ToInteger(NaN) coerces to 0 -> 'b'
    pc(Number.NaN);
}

outOfBoundsTest();

/*===
random access test
random access test done
===*/

/* Random access test for a large string.  The purpose of this test is to
 * stress the stringcache.  Note that the test is not deterministic.
 */

print('random access test');

function randomAccessTest() {
    var tmp = [];
    var str;
    var i;
    var idx, c;

    for (i = 0; i < 65536; i++) {
        tmp.push(String.fromCharCode(i));
    }
    str = new String(tmp.join(''));

    for (i = 0; i < 100000; i++) {
        idx = Math.floor(Math.random() * 65536);
        c = str.charCodeAt(idx);
        if (c !== idx) {
            print('random access test failed for index', idx);
        }
    }

    print('random access test done');
}

randomAccessTest();

/*===
coercion
testing undefined
TypeError
testing null
TypeError
testing true
0 number 116
1 number 114
2 number 117
3 number 101
testing false
0 number 102
1 number 97
2 number 108
3 number 115
4 number 101
testing 123
0 number 49
1 number 50
2 number 51
testing foo
0 number 102
1 number 111
2 number 111
testing 1,2
0 number 49
1 number 44
2 number 50
testing [object Object]
0 number 91
1 number 111
2 number 98
3 number 106
4 number 101
5 number 99
6 number 116
7 number 32
8 number 79
9 number 98
10 number 106
11 number 101
12 number 99
13 number 116
14 number 93
===*/

/* charCodeAt() is generic, check 'this' coercion */

print('coercion');

function thisCoercionTest() {
    function test(x) {
        var c;
        var i;

        print('testing', x);
        try {
            for (i = 0; ; i++) {
                c = String.prototype.charCodeAt.call(x, i);
                if (isNaN(c)) {
                    break;
                }
                print(i, typeof c, c);
            }
        } catch (e) {
            print(e.name);
        }
    }

    // undefined and null cause TypeError from CheckObjectCoercible

    test(undefined);
    test(null);

    test(true);
    test(false);
    test(123);
    test('foo');
    test([1,2]);
    test({ foo: 1, bar: 2 });
}

thisCoercionTest();


;__ce.end("basic test\n97\n98\n99\n65\n66\n67\n0\n102\n111\n111\n129\n98\n97\n114\n2047\n113\n117\n117\n120\n4660\n98\n97\n122\n65244\n120\n121\n122\n65535\noob test\n-3 NaN\n-2 NaN\n-1 NaN\n0 98\n1 97\n2 114\n3 NaN\n4 NaN\n5 NaN\n-Infinity NaN\nInfinity NaN\nNaN 98\nrandom access test\nrandom access test done\ncoercion\ntesting undefined\nTypeError\ntesting null\nTypeError\ntesting true\n0 number 116\n1 number 114\n2 number 117\n3 number 101\ntesting false\n0 number 102\n1 number 97\n2 number 108\n3 number 115\n4 number 101\ntesting 123\n0 number 49\n1 number 50\n2 number 51\ntesting foo\n0 number 102\n1 number 111\n2 number 111\ntesting 1,2\n0 number 49\n1 number 44\n2 number 50\ntesting [object Object]\n0 number 91\n1 number 111\n2 number 98\n3 number 106\n4 number 101\n5 number 99\n6 number 116\n7 number 32\n8 number 79\n9 number 98\n10 number 106\n11 number 101\n12 number 99\n13 number 116\n14 number 93\n");
