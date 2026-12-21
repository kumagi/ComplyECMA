/*---
description: jit closures/setname-loop-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '2,4,8,16,32,32,undefined,2,4,8,16,32,32,undefined,2,4,8,16,32,32,undefined,2,4,8,16,32,32,undefined,2,4,8,16,32,32,undefined,';

var f = function() {
  var p = 1;

  function h() {
    function g() {
      for (var i = 0; i < 5; ++i) {
	p = p * 2;
	appendToActual(p);
      }
    }
    g();
  }
  
  h();
  
  appendToActual(p);
}

for (var i = 0; i < 5; ++i) {
  f();
  appendToActual();
}



assertEq(actual, expected)

;__ce.end(undefined);
