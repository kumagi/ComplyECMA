/*---
description: jit basic/bug792239.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var f = String.prototype.m = function () {
    return [this.m, this];
};
var a = "s".m();
gczeal(4);
evaluate("for (a = 0; a < 13; a++) {}", { noScriptRval: true });

;__ce.end(undefined);
