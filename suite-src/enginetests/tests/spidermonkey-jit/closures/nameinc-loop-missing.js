/*---
description: jit closures/nameinc-loop-missing.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: ReferenceError
---*/
// |jit-test| error: ReferenceError

for (var i = 0; i < 10; ++i) {
  var f = function() {
    var p = 0;
    
    function g() {
      for (var i = 0; i < 5; ++i) {
	p++;
	x++;
	print(p);
      }
    }
    
    g();
    
    print(p);
  }
  f();
}

