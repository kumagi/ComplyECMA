/*---
description: js_interpreter exceptions_complete::nested_try_catch_blocks
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          checkEval((function() {
            let result = "";
            try {
              result += "outer-try";
              try {
                result += "inner-try";
                throw "inner-error";
              } catch (e) {
                result += "inner-catch";
                throw "outer-error";
              }
            } catch (e) {
              result += "outer-catch";
            }
            return result;
          })(), "outer-tryinner-tryinner-catchouter-catch");
        

;__ce.end(undefined);
