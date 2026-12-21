/*---
description: jit basic/testConstructorBail.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testConstructorBail() {
    for (let i = 0; i < 5; ++i) new Number(/x/);
}
testConstructorBail();

;__ce.end(undefined);
