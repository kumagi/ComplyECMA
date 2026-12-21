/*---
description: duk bug/test-bug-regexp-noncapturing-parse.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  This test from https://github.com/kangax/compat-table succeeds but
 *  should fail.
 */

/*===
SyntaxError
SyntaxError
===*/

try {
    var t = eval('/(?P<name>a)(?P=name)/');
    print(t);
    print(t.test("aa"));
} catch (e) {
    print(e.name);
}

try {
    // In General '(?' followed by something else than ':' is a SyntaxError.
    var t = eval('/(?X)/');
    print(t);
} catch (e) {
    print(e.name);
}


;__ce.end("SyntaxError\nSyntaxError\n");
