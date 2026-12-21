/*---
description: jit arguments/args-sum.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '666,';

function h() {
  var ans = 0;
  for (var i = 0; i < arguments.length; ++i) {
    ans += arguments[i];
  }
  return ans;
}

var q = h(600, 60, 6);
appendToActual(q);


assertEq(actual, expected)

;__ce.end(undefined);
