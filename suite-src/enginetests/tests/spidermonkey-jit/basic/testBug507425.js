/*---
description: jit basic/testBug507425.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// |jit-test| allow-oom; 
function testBug507425() {
    var r = /x/;
    for (var i = 0; i < 3; i++)
        r.lastIndex = 0;          // call a setter
    var s = ';';
    try {
        for (i = 0; i < 80; i++)
            s += s;                   // call js_CanLeaveTrace
    } catch (exc) {
        return "ok";
    }
}
assertEq(testBug507425(), "ok");

;__ce.end(undefined);
