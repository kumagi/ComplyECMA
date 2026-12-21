/*---
description: duk arguments/test-arguments-access-inner.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Arguments binding cannot be directly accessed from an inner function as
 *  there is already some binding in the inner function which prevents the
 *  access.  However, it can be accessed indirectly.
 */

/*===
foo bar quux
===*/

function f() {
    var foo = arguments;
    function g() {
        print(foo[0], foo[1], foo[2]);
    }
    return g;
}

t = f('foo', 'bar', 'quux');
t();


;__ce.end("foo bar quux\n");
