/*---
description: jit basic/testAccessCanonicalArgInGetElem.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var o = {x:42};

function f(index,param) {
    arguments[1] = 0;
    var ret = 0;
    for (var i = 0; i < 5; ++i)
        ret = arguments[index].x;
    return ret;
}

assertEq(f(2,o,o), 42);
assertEq(f(1,o,o), undefined);

;__ce.end(undefined);
