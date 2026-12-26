/*---
description: js_interpreter exceptions_quickjs_style::runtime_error_conversion_to_exceptions
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        checkEval((function() {
          let errors = [];
          
          // Test TypeError
          try {
            null.property;
          } catch (e) {
            errors.push("TypeError");
          }
          
          // Test ReferenceError
          try {
            undefinedVariable;
          } catch (e) {
            errors.push("ReferenceError");
          }
          
          // Test custom throw
          try {
            throw "CustomError";
          } catch (e) {
            errors.push("Custom");
          }
          
          return errors.join(",");
        })(), "TypeError,ReferenceError,Custom");
      

;__ce.end(undefined);
