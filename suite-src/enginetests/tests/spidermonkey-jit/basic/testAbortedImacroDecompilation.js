/*---
description: jit basic/testAbortedImacroDecompilation.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f() {
    for (var i=0; i<9; i++)
        assertEq("" + f, expected);
}

var expected = "" + f;
f();

;__ce.end(undefined);
