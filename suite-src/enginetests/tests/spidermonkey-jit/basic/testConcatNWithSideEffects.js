/*---
description: jit basic/testConcatNWithSideEffects.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var log;
function b(x) { log += 'b'; return 'B'; }
function g() {
    log = '';
    var a = {toString: function () { log += 'a'; return 'A'; }};
    assertEq("[" + a + b() + "]", "[AB]");
    assertEq(log, "ab");
}

for (var i = 0; i < 1000; ++i)
    g();


;__ce.end(undefined);
