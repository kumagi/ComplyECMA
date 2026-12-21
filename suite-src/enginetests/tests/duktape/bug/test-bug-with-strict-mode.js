/*---
description: duk bug/test-bug-with-strict-mode.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  'with' statement is a SyntaxError in strict mode.
 */

/*===
non-strict with bar
SyntaxError
===*/

function test() {
    try {
        eval("(function() { var obj={foo:'bar'}; with(obj) { print('non-strict with', obj.foo); } })();");
    } catch (e) {
        print(e.name);
    }
    try {
        eval("(function() { 'use strict'; var obj={foo:'bar'}; with(obj) { print('strict with', obj.foo); } })();");
    } catch (e) {
        print(e.name);
    }
}

test();


;__ce.end("non-strict with bar\nSyntaxError\n");
