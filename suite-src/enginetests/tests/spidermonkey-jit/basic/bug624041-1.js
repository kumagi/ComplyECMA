/*---
description: jit basic/bug624041-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var count = 0;

var a = [0, 1];
for (var i in a) {
    assertEq(++count <= 1, true);
    a.shift();
}


;__ce.end(undefined);
