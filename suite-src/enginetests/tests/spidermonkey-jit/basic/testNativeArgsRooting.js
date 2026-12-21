/*---
description: jit basic/testNativeArgsRooting.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
if ('gczeal' in this)
(function () {
   (eval("\
       (function () {\
           for (var y = 0; y < 16; ++y) {\
               if (y % 3 == 2) {\
                   gczeal(1);\
               } else {\
                   print(0 / 0);\
               }\
           }\
       });\
   "))()
})();

;__ce.end(undefined);
