/*---
description: duk bug/test-bug-autosemi-1.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
10 20
-> 10 21
-> 11 21
===*/

/* Broken at some point. */

var x = 10;
var y = 20;

function f_postinc() {
    print(x, y);

    // interpreted as "x; ++y;"
    x
    ++y

    print('->', x, y);

    // interpreted as "x++; y;"
    x++
    y

    print('->', x, y);
}

f_postinc();


;__ce.end("10 20\n-> 10 21\n-> 11 21\n");
