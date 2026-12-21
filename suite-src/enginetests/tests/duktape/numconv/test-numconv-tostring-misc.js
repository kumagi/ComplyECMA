/*---
description: duk numconv/test-numconv-tostring-misc.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
1e+23
===*/

function miscTest() {
    // Burger, Dybvig: "Printing Floating-Point Numbers Quickly
    // and Accurately", section 3.1.  IEEE round-to-even allows
    // this to be printed as "1e+23" instead of "9.999...".
    print(1e23);
}

miscTest();


;__ce.end("1e+23\n");
