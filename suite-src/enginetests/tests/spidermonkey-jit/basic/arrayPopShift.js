/*---
description: jit basic/arrayPopShift.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

/* Test pop/shift compiler paths. */

function a() {
  var x = [];
  for (var i = 0; i < 50; i++)
    x.push(i);
  for (var j = 0; j < 100; j++) {
    var z = x.shift();
    if (j < 50)
      assertEq(z, j);
    else
      assertEq(z, undefined);
  }
}
a();

function b() {
  var x = [];
  for (var i = 0; i < 50; i++)
    x.push(i);
  for (var j = 0; j < 100; j++) {
    var z = x.pop();
    if (j < 50)
      assertEq(z, 49 - j);
    else
      assertEq(z, undefined);
  }
}
b();

;__ce.end(undefined);
