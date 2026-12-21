/*---
description: jit arrow-functions/this-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// 'this' is lexically scoped in arrow functions

var obj = {
    f: function (expected) {
        assertEq(this, expected);
        return a => this;
    }
};

var g = obj.f(obj);
assertEq(g(), obj);

var obj2 = {f: obj.f};
var g2 = obj2.f(obj2);
assertEq(g2(), obj2);
assertEq(g(), obj);


;__ce.end(undefined);
