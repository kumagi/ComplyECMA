/*---
description: jit closures/name-both-hvy.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '';

// do not crash

function q() {
}

function f() {
  var j = 12;

  function g() {
    eval(""); // makes |g| heavyweight
    for (var i = 0; i < 3; ++i) {
      j;
    }
  }

  j = 13;
  q(g);  // escaping |g| makes |f| heavyweight
  g();
  j = 14;
}

f();


assertEq(actual, expected)

;__ce.end(undefined);
