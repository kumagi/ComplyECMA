/*---
description: jit gc/bug-978353.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var arr = new Float64Array(2);
function test(m) {
    arr[1] = m;
}
for(var i=0; i<20000; ++i, Array('x'))
    test(0);

;__ce.end(undefined);
