/*---
description: duk bi-string/test-bi-string-proto-charat.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
basic test
string 1 a
string 1 b
string 1 c
string 1 A
string 1 B
string 1 C
string 1 U+0000
string 1 f
string 1 o
string 1 o
string 1 U+0081
string 1 b
string 1 a
string 1 r
string 1 U+07FF
string 1 q
string 1 u
string 1 u
string 1 x
string 1 U+1234
string 1 b
string 1 a
string 1 z
string 1 U+FEDC
string 1 x
string 1 y
string 1 z
string 1 U+FFFF
===*/

print('basic test');

function charAtTest() {
    var str = new String('abcABC\u0000foo\u0081bar\u07ffquux\u1234baz\ufedcxyz\uffff');
    var i;

    // we want to print out ascii but don't want to rely on charCodeAt().
    // use a hashmap to "stringify" the non-ascii chars
    var map = {
        '\u0000': 'U+0000',
        '\u0081': 'U+0081',
        '\u07ff': 'U+07FF',
        '\u1234': 'U+1234',
        '\ufedc': 'U+FEDC',
        '\uffff': 'U+FFFF',
    }

    function pc(c) {
        print(typeof c, c.length, (c >= ' ' && c <= '~' ? c : map[c]));
    }

    // print in order
    for (i = 0; i < str.length; i++) {
        pc(str.charAt(i));
    }
}

charAtTest();

/*===
oob test
-3 0 
-2 0 
-1 0 
0 1 b
1 1 a
2 1 r
3 0 
4 0 
5 0 
-Infinity 0 
Infinity 0 
NaN 1 b
===*/

print('oob test');

function outOfBoundsTest() {
    var str = new String('bar');
    var i;

    function pc(idx) {
        var c = str.charAt(idx);
        print(idx, c.length, c);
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
    var idx, c1, c2;

    for (i = 0; i < 65536; i++) {
        tmp.push(String.fromCharCode(i));
    }
    str = new String(tmp.join(''));

    for (i = 0; i < 100000; i++) {
        idx = Math.floor(Math.random() * 65536);
        c1 = str.charAt(idx);
        c2 = String.fromCharCode(idx);  // XXX: unfortunately we depend on this too
        if (c1 !== c2) {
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
0 string t
1 string r
2 string u
3 string e
testing false
0 string f
1 string a
2 string l
3 string s
4 string e
testing 123
0 string 1
1 string 2
2 string 3
testing foo
0 string f
1 string o
2 string o
testing 1,2
0 string 1
1 string ,
2 string 2
testing [object Object]
0 string [
1 string o
2 string b
3 string j
4 string e
5 string c
6 string t
7 string  
8 string O
9 string b
10 string j
11 string e
12 string c
13 string t
14 string ]
===*/

/* charAt() is generic, check 'this' coercion */

print('coercion');

function thisCoercionTest() {
    function test(x) {
        var c;
        var i;

        print('testing', x);
        try {
            for (i = 0; ; i++) {
                c = String.prototype.charAt.call(x, i);
                if (c === '') {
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


;__ce.end("basic test\nstring 1 a\nstring 1 b\nstring 1 c\nstring 1 A\nstring 1 B\nstring 1 C\nstring 1 U+0000\nstring 1 f\nstring 1 o\nstring 1 o\nstring 1 U+0081\nstring 1 b\nstring 1 a\nstring 1 r\nstring 1 U+07FF\nstring 1 q\nstring 1 u\nstring 1 u\nstring 1 x\nstring 1 U+1234\nstring 1 b\nstring 1 a\nstring 1 z\nstring 1 U+FEDC\nstring 1 x\nstring 1 y\nstring 1 z\nstring 1 U+FFFF\noob test\n-3 0 \n-2 0 \n-1 0 \n0 1 b\n1 1 a\n2 1 r\n3 0 \n4 0 \n5 0 \n-Infinity 0 \nInfinity 0 \nNaN 1 b\nrandom access test\nrandom access test done\ncoercion\ntesting undefined\nTypeError\ntesting null\nTypeError\ntesting true\n0 string t\n1 string r\n2 string u\n3 string e\ntesting false\n0 string f\n1 string a\n2 string l\n3 string s\n4 string e\ntesting 123\n0 string 1\n1 string 2\n2 string 3\ntesting foo\n0 string f\n1 string o\n2 string o\ntesting 1,2\n0 string 1\n1 string ,\n2 string 2\ntesting [object Object]\n0 string [\n1 string o\n2 string b\n3 string j\n4 string e\n5 string c\n6 string t\n7 string  \n8 string O\n9 string b\n10 string j\n11 string e\n12 string c\n13 string t\n14 string ]\n");
