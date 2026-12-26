/*---
description: js_interpreter simple_loops::do_while_basic
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var i = 0;
        var sum = 0;
        do {
          sum += i;
          i++;
        } while (i < 3);
        checkEval(sum, "3");
      

;__ce.end(undefined);
