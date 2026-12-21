/*---
description: jit basic/test586387.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testFloatArray() {
  var v = new Float32Array(32);

  for (var i = 0; i < v.length; ++i)
    v[i] = i;

  var t = 0;
  for (var i = 0; i < v.length; ++i)
    t += v[i];

  return t;
}

assertEq(testFloatArray(), 496);

;__ce.end(undefined);
