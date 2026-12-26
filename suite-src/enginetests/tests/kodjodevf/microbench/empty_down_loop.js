/*---
description: js_interpreter microbench::empty_down_loop
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var j;
        for(j = 1000; j > 0; j--) {
        }
        checkEval(1000, "1000");
      

;__ce.end(undefined);
