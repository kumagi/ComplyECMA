/*---
description: jit basic/bug570385-3.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var actual = '';

var a = [0, 1];
a.x = 10;
delete a.x;
for (var i in a) {
    appendToActual(i);
    a.pop();
}

assertEq(actual, "0,");

;__ce.end(undefined);
