/*---
description: js_interpreter exceptions_complete::exception_in_function_call
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          checkEval((function() {
            function throwError() {
              throw "function error";
            }
            
            try {
              let result = throwError();
            } catch (e) {
              return "caught: " + e;
            }
          })(), "caught: function error");
        

;__ce.end(undefined);
