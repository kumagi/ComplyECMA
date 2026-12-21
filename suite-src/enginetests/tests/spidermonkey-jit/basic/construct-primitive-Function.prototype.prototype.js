/*---
description: jit basic/construct-primitive-Function.prototype.prototype.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
Object.defineProperty(Function.prototype, "prototype", {
  get: function() { throw 17; },
  set: function() { throw 42; }
});
this.hasOwnProperty("Intl");

;__ce.end(undefined);
