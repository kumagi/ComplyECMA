/*---
description: jit auto-regress/bug586538.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-f7cf2b7b7961-linux
// Flags: -m
//
Function("\
  for (var a = 0,i=0;i<10;++i) {\
    if (a % 3) {\
      return\
    }\
    function b() {}\
    b((function() {})([Infinity]))\
  }\
")()

;__ce.end(undefined);
