/*---
description: jit modules/bug-1217593.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
enableOsiPointRegisterChecks();
function f() {
    return this;
}
f();
f();

;__ce.end(undefined);
