/*---
description: jit basic/testBug660734.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
if (Proxy.fix) {
    var handler = { fix: function() { return []; } };
    var p = Proxy.createFunction(handler, function(){}, function(){});
    Proxy.fix(p);
    new p();
}

;__ce.end(undefined);
