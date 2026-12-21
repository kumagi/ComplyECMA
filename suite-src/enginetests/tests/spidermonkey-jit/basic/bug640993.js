/*---
description: jit basic/bug640993.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f() {
    return f;
}
f.__proto__ = null;
gc();
f();
new f();

;__ce.end(undefined);
