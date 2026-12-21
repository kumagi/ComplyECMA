/*---
description: jit basic/testInterpreterReentry4.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testInterpreterReentry4() {
    var obj = {a:1, b:1, c:1, d:1, get e() { return 1000; } };
    for (var p in obj)
        obj[p];
}
testInterpreterReentry4();

;__ce.end(undefined);
