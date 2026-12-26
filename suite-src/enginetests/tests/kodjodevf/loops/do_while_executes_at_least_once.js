/*---
description: js_interpreter loops::do_while_executes_at_least_once
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var executed = false;
          do {
            executed = true;
          } while (false);
          checkEval(executed, "true");
        

;__ce.end(undefined);
