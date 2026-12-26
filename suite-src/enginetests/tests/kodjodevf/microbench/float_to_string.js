/*---
description: js_interpreter microbench::float_to_string
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var s, r, j;
        r = 0;
        for(j = 0; j < 10; j++) {
          s = (j % 10 + 0.1) + '';
          s = (j + 0.1) + '';
          s = (j * 12345678 + 0.1) + '';
        }
        checkEval(typeof s, "string");
      

;__ce.end(undefined);
