/*---
description: jit basic/spread-call-new.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-lib-eqArrayHelper.js, sm-shell.js]
flags: [noStrict]
---*/
load(libdir + "eqArrayHelper.js");

function g(a, b, c) {
  this.value = [a, b, c];
  assertEq(Object.getPrototypeOf(this), g.prototype);
  assertEq(arguments.callee, g);
}

assertEqArray(new g(...[1, 2, 3]).value, [1, 2, 3]);

;__ce.end(undefined);
