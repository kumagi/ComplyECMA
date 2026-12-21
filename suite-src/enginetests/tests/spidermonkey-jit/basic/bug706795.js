/*---
description: jit basic/bug706795.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
executed = false;
Object.defineProperty(Object.prototype, 'x', { set: function() { executed = true; } });
function A() {
    this.x = 12;
}
new A();
assertEq(executed, true);

;__ce.end(undefined);
