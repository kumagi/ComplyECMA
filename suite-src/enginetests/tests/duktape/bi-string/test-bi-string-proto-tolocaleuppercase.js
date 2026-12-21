/*---
description: duk bi-string/test-bi-string-proto-tolocaleuppercase.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
FOOBAR
===*/

print('fOoBaR'.toLocaleUpperCase());

/*===
TypeError
TypeError
string 4 TRUE
string 5 FALSE
string 3 123
string 6 FOOBAR
string 9 1,FOO,BAR
string 15 [OBJECT OBJECT]
===*/

function coercionTest() {
    function test(str) {
        var t;

        try {
            t = String.prototype.toLocaleUpperCase.call(str);
            print(typeof t, t.length, t);
        } catch (e) {
            print(e.name);
        }
    }

    test(undefined);
    test(null);
    test(true);
    test(false);
    test(123.0);
    test('FoObAr');
    test([1,'fOO','Bar']);
    test({ foo: 1, bar: 2 });
}

coercionTest();

/* XXX: basic tests like coercion etc. */

/* XXX: test that locale specific conversions actually work.
 * How to force locale for a test?
 */


;__ce.end("FOOBAR\nTypeError\nTypeError\nstring 4 TRUE\nstring 5 FALSE\nstring 3 123\nstring 6 FOOBAR\nstring 9 1,FOO,BAR\nstring 15 [OBJECT OBJECT]\n");
