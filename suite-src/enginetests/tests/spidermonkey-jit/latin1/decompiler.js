/*---
description: jit latin1/decompiler.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Latin1
function f(someName) {
    someName();
}
try {
    f(3);
} catch(e) {
    assertEq(e.message.includes("someName"), true);
}

// TwoByte
function g(someName\u1200) {
    someName\u1200();
}
try {
    g(3);
} catch(e) {
    // Note: string is deflated; don't check for the \u1200.
    assertEq(e.message.includes("someName"), true);
}

;__ce.end(undefined);
