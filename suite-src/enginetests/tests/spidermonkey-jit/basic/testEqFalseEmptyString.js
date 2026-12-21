/*---
description: jit basic/testEqFalseEmptyString.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testEqFalseEmptyString() {
    var x = [];
    for (var i=0;i<5;++i) x.push(false == "");
    return x.join(",");
}
assertEq(testEqFalseEmptyString(), "true,true,true,true,true");

;__ce.end(undefined);
