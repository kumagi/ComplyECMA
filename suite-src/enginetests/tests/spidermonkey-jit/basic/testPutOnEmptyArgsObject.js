/*---
description: jit basic/testPutOnEmptyArgsObject.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var g;

function h() {
    return arguments.length;
}

function f() {
    var args = arguments;
    g = function() { return h.apply(this, args); }
}

for (var i = 0; i < 10; ++i) {
    f();
}

assertEq(g(), 0);

;__ce.end(undefined);
