/*---
description: jit basic/bug594108.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var res;
for (var i = 0; i < 10; i++) {
    var re = /a(b)c/;
    var b = (re.exec(""), v = re.exec("abc")) !== null;
    assertEq(v[0], "abc");
    assertEq(v[1], "b");
}


;__ce.end(undefined);
