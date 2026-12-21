/*---
description: duk lex/test-lex-es2021-digit-separator.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  ES2021 decimal separator
 */

/*===
1000000
4294967295
2882400255
128
42798
1000000
1000000000000
SyntaxError
SyntaxError
SyntaxError
SyntaxError
SyntaxError
SyntaxError
SyntaxError
SyntaxError
SyntaxError
SyntaxError
1000000
===*/

function test() {
    function f(x) {
        try {
            print(eval(x));
        } catch (e) {
            print(e.name);
        }
    }

    f('1_000_000');
    f('0xffff_ffff');
    f('0xABCD_EFFF');
    f('0b1000_0000');
    f('0o123_456');
    f('1_000_000.000_000');
    f('1e1_2');
    f('1__000');
    f('1000__');
    f('1.000__');
    f('1.__000');
    f('1._000');
    f('1_e6');
    f('1e_6');
    f('0x_ffff');
    f('0xff__ff');
    f('0b1_2');

    // Also allowed in strict mode.
    f('(function () { "use strict"; return 1_000_000; })()');
}

test();


;__ce.end("1000000\n4294967295\n2882400255\n128\n42798\n1000000\n1000000000000\nSyntaxError\nSyntaxError\nSyntaxError\nSyntaxError\nSyntaxError\nSyntaxError\nSyntaxError\nSyntaxError\nSyntaxError\nSyntaxError\n1000000\n");
