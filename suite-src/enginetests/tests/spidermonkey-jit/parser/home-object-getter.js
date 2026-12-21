/*---
description: jit parser/home-object-getter.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var o = {get a() {
    return eval("5");
}}
assertEq(o.a, 5);

;__ce.end(undefined);
