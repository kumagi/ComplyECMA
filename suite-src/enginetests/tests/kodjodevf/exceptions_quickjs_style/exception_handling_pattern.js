/*---
description: js_interpreter exceptions_quickjs_style::exception_handling_pattern
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        checkEval((function() {
          function safeOperation(operation) {
            try {
              return { success: true, result: operation() };
            } catch (e) {
              return { success: false, error: e };
            }
          }
          
          function riskyOperation() {
            throw "Something went wrong";
          }
          
          let result1 = safeOperation(() => 42);
          let result2 = safeOperation(riskyOperation);
          
          return result1.success + ":" + result1.result + "|" + 
                 result2.success + ":" + result2.error;
        })(), "true:42|false:Something went wrong");
      

;__ce.end(undefined);
