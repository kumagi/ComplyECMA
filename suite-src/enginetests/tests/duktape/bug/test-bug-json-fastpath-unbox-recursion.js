/*---
description: duk bug/test-bug-json-fastpath-unbox-recursion.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Recursion depth book-keeping bug for JSON.stringify() fast path
 *  when unboxing objects.  When the fast path code unboxes e.g. a
 *  String to encode the plain string, it doesn't decrease recursion
 *  depth.
 *
 *  This bug has no outward effect except for being slower than intended:
 *  the fast path reaches an internal recursion limit and falls back to
 *  the slow path which works correctly.
 */

/*===
80001
===*/

function test() {
    var val = [];
    for (var i = 0; i < 10000; i++) {
        val.push(new String('dummy'));
    }

    var res = JSON.stringify(val);
    print(res.length);
}

test();


;__ce.end("80001\n");
