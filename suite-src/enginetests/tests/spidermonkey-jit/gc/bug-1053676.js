/*---
description: jit gc/bug-1053676.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// |jit-test| ion-eager;
if (typeof Symbol !== "function") quit(0);

var x
(function() {
    x
}());
verifyprebarriers();
x = x * 0
x = Symbol();
gc();
evalcx("x=1", this);

;__ce.end(undefined);
