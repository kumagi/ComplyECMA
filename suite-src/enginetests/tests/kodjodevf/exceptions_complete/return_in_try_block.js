/*---
description: js_interpreter exceptions_complete::return_in_try_block
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          checkEval((function() {
            try {
              return "from-try";
            } catch (e) {
              return "from-catch";
            }
            return "unreachable";
          })(), "from-try");
        

;__ce.end(undefined);
