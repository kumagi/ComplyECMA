/*---
description: jit basic/bug552196.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
(Function("\
  for (a = 0; a < 5; a++)\n\
  (function f(b) {\n\
    if (b > 0) {\n\
      f(b - 1)\n\
    }\n\
  })\n\
  (3)\n\
"))()

/* Don't assert. */


;__ce.end(undefined);
