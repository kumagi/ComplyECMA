/*---
description: js_interpreter exceptions_complete::catch_without_parameter
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          checkEval((function() {
            try {
              throw "error";
            } catch {
              return "caught";
            }
          })(), "caught");
        

;__ce.end(undefined);
