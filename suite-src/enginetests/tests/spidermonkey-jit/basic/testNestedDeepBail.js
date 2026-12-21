/*---
description: jit basic/testNestedDeepBail.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var _quit;
function testNestedDeepBail()
{
    _quit = false;
    function loop() {
        for (var i = 0; i < 4; i++)
            ;
    }
    loop();

    function f() {
        loop();
        _quit = true;
    }

    var stk = [[1], [], [], [], []];
    while (!_quit)
        stk.pop().forEach(f);
}
testNestedDeepBail();

;__ce.end(undefined);
