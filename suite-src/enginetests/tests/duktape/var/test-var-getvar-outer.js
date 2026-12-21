/*---
description: duk var/test-var-getvar-outer.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
123
123
===*/

function outer() {
    var x = 123;
    function inner() { print(x); }
    inner();
}
outer();

eval('"use strict"; function outer() { var x = 123; function inner() { print(x); }; inner(); }; outer();');


;__ce.end("123\n123\n");
