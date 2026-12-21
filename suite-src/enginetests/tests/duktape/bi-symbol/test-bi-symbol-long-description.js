/*---
description: duk bi-symbol/test-bi-symbol-long-description.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Symbol with a huge description.
 */

/*===
20000008
20000008
===*/

function test() {
    var s;

    s = Symbol('x\ucafe'.repeat(1e7));
    print(String(s).length);

    s = Symbol.for('x\ucafe'.repeat(1e7));
    print(String(s).length);
}

test();


;__ce.end("20000008\n20000008\n");
