/*---
description: jit basic/setCallEvalMiddle2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
eval(1); // avoid global shape change when we call eval below
function q() {
  var x = 1;
  function f() {
    function g() { 
      var t=0;
      for (var i=0; i<3; i++)
        x = i;
      assertEq(x, 2);
      eval("var x = 3");
    };
    g();
    g();
    assertEq(x, 2);
  }
  f();
}
q();

;__ce.end(undefined);
