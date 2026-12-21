/*---
description: duk bi-string/test-bi-string-proto-concat.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
basic
string 3 foo
string 3 foo
string 12 fooundefined
string 16 fooundefinednull
string 20 fooundefinednulltrue
string 25 fooundefinednulltruefalse
string 28 fooundefinednulltruefalse123
string 31 fooundefinednulltruefalse123bar
string 34 fooundefinednulltruefalse123bar1,2
string 49 fooundefinednulltruefalse123bar1,2[object Object]
string 3 foo
===*/

print('basic');

function concatTest() {
    var str = String('foo');

    function pv(x) {
        print(typeof x, x.length, x);
    }

    pv(str);
    pv(str.concat());
    pv(str.concat(undefined));
    pv(str.concat(undefined, null));
    pv(str.concat(undefined, null, true));
    pv(str.concat(undefined, null, true, false));
    pv(str.concat(undefined, null, true, false, 123));
    pv(str.concat(undefined, null, true, false, 123, 'bar'));
    pv(str.concat(undefined, null, true, false, 123, 'bar', [1,2]));
    pv(str.concat(undefined, null, true, false, 123, 'bar', [1,2], { foo: 1, bar: 2 }));
    pv(str);
}

concatTest();

/*===
unicode
102
111
111
4660
2046
128
102
111
111
65535
===*/

print('unicode');

function unicodeTest() {
    var str = new String('foo\u1234');
    var t;
    var i;

    t = str.concat('\u07fe', '\u0080foo', '\uffff');
    for (i = 0; i < t.length; i++) {
        print(t.charCodeAt(i));
    }
}

unicodeTest();

/*===
coercion
TypeError
TypeError
string 7 truebar
string 8 falsebar
string 6 123bar
string 6 foobar
string 6 1,2bar
string 18 [object Object]bar
toString() obj1
toString() obj2
toString() obj3
string 15 firstfoobarquux
===*/

print('coercion');

function coercionTest() {
    var t;

    function test(x) {
        var t;
        try {
            t = String.prototype.concat.call(x, 'bar');
            print(typeof t, t.length, t);
        } catch (e) {
            print(e.name);
        }
    }
    function mkObj(name, strval) {
        return {
            toString: function() { print('toString()', name); return strval; },
            valueOf: function() { print('valueOf()', name); return 'unexpected'; }
        };
    }

    // expect TypeError for these
    test(undefined);
    test(null);

    // and a ToString() coercion for these
    test(true);
    test(false);
    test(123);
    test('foo');
    test([1,2]);
    test({ foo: 1, bar: 2 });

    // coercion side effect test
    t = String.prototype.concat.call('first', mkObj('obj1', 'foo'), mkObj('obj2', 'bar'), mkObj('obj3', 'quux'));
    print(typeof t, t.length, t);
}

coercionTest();


;__ce.end("basic\nstring 3 foo\nstring 3 foo\nstring 12 fooundefined\nstring 16 fooundefinednull\nstring 20 fooundefinednulltrue\nstring 25 fooundefinednulltruefalse\nstring 28 fooundefinednulltruefalse123\nstring 31 fooundefinednulltruefalse123bar\nstring 34 fooundefinednulltruefalse123bar1,2\nstring 49 fooundefinednulltruefalse123bar1,2[object Object]\nstring 3 foo\nunicode\n102\n111\n111\n4660\n2046\n128\n102\n111\n111\n65535\ncoercion\nTypeError\nTypeError\nstring 7 truebar\nstring 8 falsebar\nstring 6 123bar\nstring 6 foobar\nstring 6 1,2bar\nstring 18 [object Object]bar\ntoString() obj1\ntoString() obj2\ntoString() obj3\nstring 15 firstfoobarquux\n");
