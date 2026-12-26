/*---
description: js_interpreter microbench::string_build1x
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var i, j, r;
        for(j = 0; j < 5; j++) {
          r = "";
          for(i = 0; i < 100; i++)
            r = r + "x";
        }
        checkEval(r.length, "100");
      

;__ce.end(undefined);
