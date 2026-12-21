/*---
description: jit basic/testStringConstructorWithExtraArg.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testStringConstructorWithExtraArg() {
    for (let i = 0; i < 5; ++i)
        new String(new String(), 2);
    return "ok";
}
assertEq(testStringConstructorWithExtraArg(), "ok");

;__ce.end(undefined);
