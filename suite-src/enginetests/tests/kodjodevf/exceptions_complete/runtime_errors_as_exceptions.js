/*---
description: js_interpreter exceptions_complete::runtime_errors_as_exceptions
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          checkEval((function() {
            try {
              null.property; // Doit lancer TypeError
            } catch (e) {
              return "caught runtime error";
            }
          })(), "caught runtime error");
        

;__ce.end(undefined);
