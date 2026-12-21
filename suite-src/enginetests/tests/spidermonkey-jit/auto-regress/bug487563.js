/*---
description: jit auto-regress/bug487563.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-86c8e18f20eb-linux
// Flags:
//
try {
  !(Iterator((
    eval("\
      (function(){\
        (function a() { \
          new function(){\
            __iterator__ = a\
          }\
        }\
      )(); \
      return this\
      })")
  )()))
} catch(e) {}

;__ce.end(undefined);
