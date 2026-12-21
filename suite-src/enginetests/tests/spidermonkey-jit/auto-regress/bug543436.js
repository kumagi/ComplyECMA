/*---
description: jit auto-regress/bug543436.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-f57b95afb57e-linux
// Flags:
//
(function() {
  try {
    eval("\
      function() {\
        if (3)\
        (1 for (x in []));\
        else \
        (this._ = function(){})\
      }\
    ");
  } catch(e) {}
})()

;__ce.end(undefined);
