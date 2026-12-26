/*---
description: js_interpreter microbench::int_to_string
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var s, r, j;
        r = 0;
        for(j = 0; j < 10; j++) {
          s = (j % 10) + '';
          s = (j % 100) + '';
          s = (j) + '';
        }
        checkEval(s, "9");
      

;__ce.end(undefined);
