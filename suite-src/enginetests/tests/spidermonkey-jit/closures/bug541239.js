/*---
description: jit closures/bug541239.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function m() {
 var d = 73;

 return (eval("\n\
   (function() {\n\
     return function() {\n\
       yield ((function() {\n\
         print(d);\n\
         return d\n\
       })())\n\
     } ();\n\
   })\n\
 "))();
}

m().next();

;__ce.end(undefined);
