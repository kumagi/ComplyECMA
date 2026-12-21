/*---
description: duk dev/test-dev-mutate-propaccess-in-expr.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Mutate a property access as part of an expression.  Conceptually the lookup
 *  must happen before proceeding with the expression.
 */

/*===
1123
1123
===*/

function test1() {
    var obj = { foo: 123 };
    var alt = { foo: 234 };

    print(obj.foo + (obj = alt, 1000));
}

function test2() {
    var obj = { foo: 123 };
    var alt = { foo: 234 };

    print(obj['foo'] + (obj = alt, 1000));
}

test1();
test2();


;__ce.end("1123\n1123\n");
