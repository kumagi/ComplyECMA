/*---
description: jit arrow-functions/this-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// 'this' is lexically scoped in direct eval code in arrow functions

var obj = {
    f: function (s) {
        return a => eval(s);
    }
};

var g = obj.f("this");
assertEq(g(), obj);

var obj2 = {g: g, fail: true};
assertEq(obj2.g(), obj);

;__ce.end(undefined);
