/*---
description: duk dev/test-dev-inlined-unary-lnot.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js, duktape-util-object.js]
flags: [noStrict]
---*/
/*
 *  Some tests for unary logical not inline optimizations.
 */

/*@include util-object.js@*/

/*===
comparison
-Infinity false
-1 false
-0.5 false
0 true
0 true
0.5 false
1 false
Infinity false
NaN true
true false
false true
inlined lnot
false
false
false
true
true
false
false
false
true
false
true
inlined double lnot
true
true
true
false
false
true
true
true
false
true
false
===*/

function test() {
    // This will not be inlined, of course; for comparison
    print('comparison');
    [ -1/0, -1, -0.5, -0, +0, 0.5, 1, 1/0, 0/0, true, false ].forEach(function (x) {
        print(x, !x);
    });

    print('inlined lnot');
    print(!(-1/0));
    print(!-1);
    print(!-0.5);
    print(!-0);
    print(!+0);
    print(!0.5);
    print(!1);
    print(!(1/0));
    print(!(0/0));
    print(!true);
    print(!false);

    print('inlined double lnot');
    print(!!(-1/0));
    print(!!-1);
    print(!!-0.5);
    print(!!-0);
    print(!!+0);
    print(!!0.5);
    print(!!1);
    print(!!(1/0));
    print(!!(0/0));
    print(!!true);
    print(!!false);
}

function getBytecodeSize(f) {
    return getObjectBytecodeSize(f);
}

test();

/*===
here
===*/

// Because of inlining, these should compile to the same bytesize
var f0 = function f0() { print(-0); };  // -0 will not use LDINT and will differ from others
var f1 = function f1() { print(0); };   // +0 will use LDINT
var f2 = function f2() { print(!0); };
var f3 = function f3() { print(!!0); };
var f4 = function f4() { print(1); };
var f5 = function f5() { print(!1); };
var f6 = function f6() { print(!!1); };
var f7 = function f7() { print(true); };
var f8 = function f8() { print(!true); };
var f9 = function f9() { print(!!true); };
var f10 = function f10() { print(false); };
var f11 = function f11() { print(!false); };
var f12 = function f12() { print(!!false); };

var f1size = getBytecodeSize(f1);
[ f1, f2, f3, f4, f5, f6, f7, f8, f9, f10, f11, f12 ].forEach(function (f) {
    //print(f, getBytecodeSize(f));
    if (getBytecodeSize(f) !== f1size) {
        print('bytecode size differs: ' + f);
    }
});

print('here');


;__ce.end("comparison\n-Infinity false\n-1 false\n-0.5 false\n0 true\n0 true\n0.5 false\n1 false\nInfinity false\nNaN true\ntrue false\nfalse true\ninlined lnot\nfalse\nfalse\nfalse\ntrue\ntrue\nfalse\nfalse\nfalse\ntrue\nfalse\ntrue\ninlined double lnot\ntrue\ntrue\ntrue\nfalse\nfalse\ntrue\ntrue\ntrue\nfalse\ntrue\nfalse\nhere\n");
