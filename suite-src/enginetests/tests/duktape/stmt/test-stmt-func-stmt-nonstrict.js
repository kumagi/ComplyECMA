/*---
description: duk stmt/test-stmt-func-stmt-nonstrict.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
a called
a called
b called
b called
===*/

try {
    function a() {
        print('a called');
    }
    a();
} catch (e) {
    print(e.stack || e);
}
// In Node.js v12.7.0 'a' is still visible here, i.e. declaration
// is hoisted.
a();

function test() {
    try {
        function b() {
            print('b called');
        }
        b();
    } catch (e) {
        print(e.stack || e);
    }
    // Also hoisted here.
    b();
}
test();


;__ce.end("a called\na called\nb called\nb called\n");
