/*---
description: jit basic/bug595963-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function remove(k, L) {
  for (var i in k) {
    if (i == L)
      k.splice(L, 3);
  }
}
function f(k) {
  var L = 0;
  for (var i in k) {
    if (L == 1)
      remove(k, L);
    L++;
    assertEq(k[i], 3);
  }
  assertEq(L, 4);
}

var a = [3, 3, 3, 3, 3, 3, 3];
f(a);

;__ce.end(undefined);
