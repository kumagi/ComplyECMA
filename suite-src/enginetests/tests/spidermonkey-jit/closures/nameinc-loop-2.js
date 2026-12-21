/*---
description: jit closures/nameinc-loop-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '1,2,3,4,5,5,undefined,1,2,3,4,5,5,undefined,1,2,3,4,5,5,undefined,1,2,3,4,5,5,undefined,1,2,3,4,5,5,undefined,';

var f = function() {
  var p = 0;
  
  function g() {
    for (var i = 0; i < 5; ++i) {
      p++;
      appendToActual(p);
    }
  }
  
  g();
  
  appendToActual(p);
}

for (var i = 0; i < 5; ++i) {
  f();
  appendToActual();
}



assertEq(actual, expected)

;__ce.end(undefined);
