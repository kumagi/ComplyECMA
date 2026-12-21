/*---
description: jit closures/t036.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '77,77,';

var o = {
 x: 11,
 y: 13
};

function g() {
  with (o) {
    var x = 77;
    for (var i = 0; i < 5; ++i) {
      var f = function() { appendToActual(x); }
    }
    f();
  }

  f();
}

g();


assertEq(actual, expected)

;__ce.end(undefined);
