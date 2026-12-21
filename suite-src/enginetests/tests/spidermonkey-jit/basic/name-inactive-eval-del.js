/*---
description: jit basic/name-inactive-eval-del.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function mp(g) {
  ans = ''
  for (var i = 0; i < 5; ++i) {
    ans += g();
  }
  return ans;
}

var f = eval("(function() { var k = 5; function g() { return k; } k = 6; mp(g); delete k; return mp(g); })");
assertEq(f(), "66666");

;__ce.end(undefined);
