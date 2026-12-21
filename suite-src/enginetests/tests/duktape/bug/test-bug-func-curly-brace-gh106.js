/*---
description: duk bug/test-bug-func-curly-brace-gh106.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  https://github.com/svaarala/duktape/issues/106
 */

/*===
SyntaxError
SyntaxError
===*/

function test1() {
    var src = 'function foo() [}; foo;';
    print(typeof eval(src));
}

function test2() {
    var src = '(function () [})';
    print(typeof eval(src));
}

try {
    test1();
} catch (e) {
    print(e.name);
}

try {
    test2();
} catch (e) {
    print(e.name);
}


;__ce.end("SyntaxError\nSyntaxError\n");
