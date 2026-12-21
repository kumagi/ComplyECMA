/*---
description: jit basic/bug566637.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
for (var j = 0; j < 9; j++) {
    var a = j;
    var b = this.a;
}
assertEq(b, 8);

;__ce.end(undefined);
