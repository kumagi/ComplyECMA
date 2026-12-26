/*---
description: js_interpreter exceptions_complete::catch_parameter_scope
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          checkEval((function() {
            let e = "outer";
            try {
              throw "inner";
            } catch (e) {
              return e;
            }
            return e;
          })(), "inner");
        

;__ce.end(undefined);
