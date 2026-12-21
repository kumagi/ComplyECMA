/*---
description: jit basic/testPartialFlatClosure.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
assertEq((('-r', function (s) {
    function C(i) {
        this.m = function () { return i * t; }
    }
    var t = s;
    var a = [];
    for (var i = 0; i < 5; i++)
        a[a.length] = new C(i);
    return a;
})(42))[4].m(), 168);

;__ce.end(undefined);
