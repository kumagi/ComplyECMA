/*---
description: js_interpreter microbench::global_write_strict
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
        "use strict";
        var j;
        for(j = 0; j < 10; j++) {
          global_var0 = j;
          global_var0 = j;
          global_var0 = j;
          global_var0 = j;
        }
        checkEval(global_var0, "9");
      

;__ce.end(undefined);
