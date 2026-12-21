/*---
description: jit basic/testMethodInit.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testMethodInit() {  // bug 503198
    function o() { return 'o'; }
    function k() { return 'k'; }

    var x;
    for (var i = 0; i < 10; i++)
        x = {o: o, k: k};
    return x.o() + x.k();
}
assertEq(testMethodInit(), "ok");

;__ce.end(undefined);
