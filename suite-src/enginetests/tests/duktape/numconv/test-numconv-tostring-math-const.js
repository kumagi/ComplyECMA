/*---
description: duk numconv/test-numconv-tostring-math-const.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
2.718281828459045
2.302585092994046
0.6931471805599453
1.4426950408889634
0.4342944819032518
3.141592653589793
0.7071067811865476
1.4142135623730951
===*/

function mathConstTest() {
    var names = [ 'E', 'LN10', 'LN2', 'LOG2E', 'LOG10E', 'PI', 'SQRT1_2', 'SQRT2' ];
    var i;

    for (i = 0; i < names.length; i++) {
        print(Math[names[i]]);
    }
}

mathConstTest()


;__ce.end("2.718281828459045\n2.302585092994046\n0.6931471805599453\n1.4426950408889634\n0.4342944819032518\n3.141592653589793\n0.7071067811865476\n1.4142135623730951\n");
