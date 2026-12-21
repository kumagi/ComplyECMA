/*---
description: jit closures/bug540243.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
for (a in (eval("\
  (function() {\
    return function() {\
      yield ((function() {\
        return d\
      })())\
    } ();\
  var d = []\
  })\
"))());

;__ce.end(undefined);
