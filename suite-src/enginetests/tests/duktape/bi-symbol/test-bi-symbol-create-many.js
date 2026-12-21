/*---
description: duk bi-symbol/test-bi-symbol-create-many.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Create 10M symbols.
 */

/*===
done
===*/

function test() {
    var i, s;

    for (i = 0; i < 1e7; i++) {
        s = Symbol('foo');
    }
    print('done');
}

test();


;__ce.end("done\n");
