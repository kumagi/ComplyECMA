/*---
description: jit closures/lambda-light.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '10,';

function f(x) {
  {
    let x2 = 10;
    for (var i = 0; i < 5; ++i) {
      var g = function () {
	appendToActual(x2);
      };
    }
    g();
  }
}

f(1);


assertEq(actual, expected)

;__ce.end(undefined);
