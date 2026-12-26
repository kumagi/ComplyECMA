/*---
description: js_interpreter microbench::math_min
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var i, j, r;
        r = 0;
        for(j = 0; j < 5; j++) {
          for(i = 0; i < 100; i++)
            r = Math.min(i, 500);
        }
        checkEval(r, "99");
      

;__ce.end(undefined);
