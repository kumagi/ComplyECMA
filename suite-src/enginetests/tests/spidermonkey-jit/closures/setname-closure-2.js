/*---
description: jit closures/setname-closure-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '16,';

var f = function() {
  var p = 1;
  
  function g() {
    for (var i = 0; i < 5; ++i) {
      p = i * i;
    }
  }
  
  function h() {
    appendToActual(p);
  }

  return [g, h];
};

var [ g,h ] = f();
for (var i = 0; i < 5; ++i) {
  g();
}
h();


assertEq(actual, expected)

;__ce.end(undefined);
