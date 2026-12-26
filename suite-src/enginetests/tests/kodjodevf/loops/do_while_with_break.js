/*---
description: js_interpreter loops::do_while_with_break
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var i = 0;
          var sum = 0;
          do {
            if (i > 3) break;
            sum += i;
            i++;
          } while (i < 10);
          checkEval(sum, "6");
        

;__ce.end(undefined);
