/*---
description: jit basic/testBug558446.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f(a, b) { return a + " " + b; }

for (var i = 0; i < 10; ++i) {
    var s = '';
    var a = {toString: function () { s += 'a'; return 'a'; }};
    var b = {toString: function () { s += 'b'; return 'b'; }};
    f(a, b);
    assertEq(s, 'ab');
}


;__ce.end(undefined);
