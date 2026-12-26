/*---
description: njs async_exception_in_await.js
info: source=njs license=BSD-2-Clause rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

var p = new Promise(() => 0);
Object.defineProperty(p, "constructor", {get: () => ({}).a.a});

async function g() {
    try {
        await p;
    } catch (e) {
    }
}

function f() {
    g();

    return 42;
}

assert.sameValue(f(), 42);
