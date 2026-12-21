/*---
description: jit basic/bug719750.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f( )  {
  var [ [x], e ]  = ["*", "/", "%"];
    function h() {
      for (var i = 0; i < 5; ++i) {
        x = i * 2;
      }
    }
    h();
  assertEq(x, 8);
} 
f();


;__ce.end(undefined);
