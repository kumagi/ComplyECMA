/*---
description: js_interpreter exceptions_complete::finally_executes_without_exception
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          checkEval((function() {
            let result = "";
            try {
              result += "try";
            } finally {
              result += "finally";
            }
            return result;
          })(), "tryfinally");
        

;__ce.end(undefined);
