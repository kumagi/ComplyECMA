/*---
description: js_interpreter loops::basic_do_while_loop
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var i = 0;
          var sum = 0;
          do {
            sum += i;
            i++;
          } while (i < 5);
          checkEval(sum, "10");
        

;__ce.end(undefined);
