/*---
description: js_interpreter exceptions_complete::return_in_try_catch_finally
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          checkEval((function() {
            try {
              return "try";
            } catch (e) {
              return "catch";
            } finally {
              return "finally";
            }
          })(), "finally");
        

;__ce.end(undefined);
