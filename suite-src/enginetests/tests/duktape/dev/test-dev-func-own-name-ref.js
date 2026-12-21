/*---
description: duk dev/test-dev-func-own-name-ref.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
function
function
===*/

/* Simple test that function declaration name and function expression name
 * can be accessed from inside the function.
 */
function foo() {
    print(typeof foo);
}

foo();

var funcexpr = 'not visible';
var temp = function funcexpr() {
    print(typeof funcexpr);
};

temp();


;__ce.end("function\nfunction\n");
