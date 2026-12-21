/*---
description: jit basic/bug559912.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

function s(f) { this._m = f; }
function C() {
    Object.defineProperty(this, "m", {set: s});
    this.m = function () {};
}
var last = {};
for (var i = 0; i < 20; i++) {
  var a = new C;
  assertEq(a._m === last._m, false);
  last = a;
}

;__ce.end(undefined);
