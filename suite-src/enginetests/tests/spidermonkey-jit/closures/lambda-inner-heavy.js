/*---
description: jit closures/lambda-inner-heavy.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = '0,0,0,0,0,0,0,1,1,1,1,1,1,1,2,2,2,2,2,2,2,3,3,3,3,3,3,3,4,4,4,4,4,4,4,';

function g(a) {
  a();
}

function n() {
}

function f(y) {
  for (var i = 0; i < 7; ++i) {
    var q;
    q = function() { 
      appendToActual(y);
      
      var m = 1;
      var z = function() {
	appendToActual(m);
      }
      m = 2;
    };
    g(q);
  }
}

for (var i = 0; i < 5; ++i) {
  f(i);
 }


assertEq(actual, expected)

;__ce.end(undefined);
