/*---
description: jit basic/bug643243.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
{
    function newSandbox(n) {}
}
var o12 = Float32Array.prototype;
function f12(o) {
    eval('o')['__proto_' + '_'] = null;
}
for (var i = 0; i < 14; i++) {
    gc()
    new f12(o12);
}

;__ce.end(undefined);
