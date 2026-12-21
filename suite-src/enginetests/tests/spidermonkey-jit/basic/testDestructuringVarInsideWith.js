/*---
description: jit basic/testDestructuringVarInsideWith.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
with ({b:1}) {
    const [ b ] = [];
    assertEq(b, undefined);
}

;__ce.end(undefined);
