/*---
description: jit basic/testNegativeGETELEMIndex.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testNegativeGETELEMIndex()
{
    for (let i=0;i<3;++i) /x/[-4];
    return "ok";
}
assertEq(testNegativeGETELEMIndex(), "ok");

;__ce.end(undefined);
