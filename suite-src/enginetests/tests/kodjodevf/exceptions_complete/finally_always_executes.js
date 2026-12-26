/*---
description: js_interpreter exceptions_complete::finally_always_executes
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          checkEval((function() {
            let result = "";
            try {
              result += "try";
              throw "error";
            } catch (e) {
              result += "catch";
            } finally {
              result += "finally";
            }
            return result;
          })(), "trycatchfinally");
        

;__ce.end(undefined);
