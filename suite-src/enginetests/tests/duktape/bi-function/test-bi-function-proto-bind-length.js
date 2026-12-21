/*---
description: duk bi-function/test-bi-function-proto-bind-length.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
123
0
dummy
0
===*/

function test() {
    var f, g;

    // In ES2015 .bind() doesn't coerce the length so '123' is treated as 0.
    f = function f() {};
    Object.defineProperty(f, 'length', { value: '123' });
    print(f.length);
    g = f.bind(null, 123);
    print(g.length);

    // Same for a string which isn't number like.
    f = function f() {};
    Object.defineProperty(f, 'length', { value: 'dummy' });
    print(f.length);
    g = f.bind(null, 123);
    print(g.length);
}

test();


;__ce.end("123\n0\ndummy\n0\n");
