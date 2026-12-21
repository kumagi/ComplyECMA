/*---
description: duk bug/test-bug-regexp-class-dash.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Bug in RegExp class dash parsing: https://github.com/svaarala/duktape/issues/1569
 */

/*===
true
true
true
true
===*/

function test() {
    var re;

    re = /^[a-zA-Z0-9_!#$%&'*+.^`|~-]+$/;
    print(re.test('Content-Type'));
    re = /^[a-zA-Z0-9_!#$%&'*+.^`|~\-]+$/;
    print(re.test('Content-Type'));

    re = /[-]/;
    print(re.test('-'));
    re = /[\-]/;
    print(re.test('-'));
}

test();


;__ce.end("true\ntrue\ntrue\ntrue\n");
