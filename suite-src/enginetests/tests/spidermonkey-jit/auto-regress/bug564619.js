/*---
description: jit auto-regress/bug564619.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-a214b695dc7b-linux
// Flags: -j
//
(function() {
  eval("\
    function c() {\
      for (var b = 0; b < 2; ++b) {\
        print(this)\
      }\
    }\
    c();\
    c();\
  ")
})()

;__ce.end(undefined);
