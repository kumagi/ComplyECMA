/*---
description: jit arguments/testDelArg2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f(del) {
    o = arguments;
    if (del)
        delete o[2];
    for (var i = 0; i < 10; ++i)
        assertEq(o[2] == undefined, del);
}

// record without arg deleted
f(false, 1,2,3,4);

// run with arg deleted
f(true, 1,2,3,4);

;__ce.end(undefined);
