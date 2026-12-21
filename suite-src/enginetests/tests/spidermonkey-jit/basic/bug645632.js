/*---
description: jit basic/bug645632.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

function f(o) {
    o[{}] = 1;
    with(Object) {}
}
f(Object.prototype);

;__ce.end(undefined);
