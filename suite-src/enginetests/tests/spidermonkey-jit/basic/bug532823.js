/*---
description: jit basic/bug532823.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function loop(f) {
  var p;
  for (var i = 0; i < 10; ++i) {
    p = f();
  }
  return p;
}

function f(j, k) {
  var g = function() { return k; }

  var ans = '';

  for (k = 0; k < 5; ++k) {
    ans += loop(g);
  }
  return ans;
}

var t0 = new Date;
var actual = f(1);

assertEq(actual, '01234');

;__ce.end(undefined);
