/*---
description: jit basic/typed-array-getprop-out-of-range.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var r = Object.prototype[0] = /a/;

function test()
{
  for (var i = 0, sz = 9; i < sz; i++)
  {
    var ta = new Int8Array();
    assertEq(ta[0], undefined);
  }
}
test();

;__ce.end(undefined);
