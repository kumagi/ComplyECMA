/*---
description: jit basic/testNewObject.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testNewObject()
{
    var a = {};
    for (var i = 0; i < 10; ++i)
	a = new Object();
    return a;
}
assertEq(testNewObject().__proto__, {}.__proto__);

;__ce.end(undefined);
