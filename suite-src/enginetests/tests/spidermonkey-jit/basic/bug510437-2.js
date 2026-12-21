/*---
description: jit basic/bug510437-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f() {
  eval("g=function() { \
          for (let x=0; x < 2; ++x) { \
            d=x \
          } \
        }")
  g();
  eval("var d")
  g();
}

f();
assertEq(d, 1);

;__ce.end(undefined);
