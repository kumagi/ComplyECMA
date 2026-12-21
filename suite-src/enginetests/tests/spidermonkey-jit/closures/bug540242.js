/*---
description: jit closures/bug540242.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
for (j = 0; j < 1; j++) {
 var f = eval("\
   (function() {\
     for (var a = 0; a < 8; ++a) {\
       if (a % 3 == 2) {\
         eval(\"\
           for(b in[0,0,0,0]) {\
             print()\
           }\
         \")\
       }\
       gc()\
     }\
   })\
 ");
 f()
}

;__ce.end(undefined);
