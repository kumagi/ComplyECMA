/*---
description: duk bug/test-bug-currpc-valgrind-gh294.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Memory unsafety issue when developing GH-294.
 */

/*===
f
g
Error: myerror
===*/

function f() {
    print('f');
    function g() {
        print('g');
        throw new Error('myerror');
    }
    g();
}

try {
    // Calling as f() does not trigger the error, but calling through
    // apply() does.  The internal difference is that apply() goes through
    // duk_handle_call().
    f.apply();
} catch (e) {
    print(e);
}


;__ce.end("f\ng\nError: myerror\n");
