/*---
description: jit basic/testBug607659.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var g = 0;
Object.defineProperty(RegExp.prototype, 'test', { get:function() { ++g } });
function f() {
    for (var i = 0; i < 100; ++i)
        /a/.exec('a');
}
f();
assertEq(g, 0);

;__ce.end(undefined);
