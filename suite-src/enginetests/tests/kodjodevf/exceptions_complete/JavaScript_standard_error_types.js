/*---
description: js_interpreter exceptions_complete::JavaScript_standard_error_types
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          checkEval((function() {
            let results = [];
            
            // Test different error scenarios
            try {
              nonExistentVariable;
            } catch (e) {
              results.push("ReferenceError");
            }
            
            try {
              null.property;
            } catch (e) {
              results.push("TypeError");
            }
            
            return results.join(",");
          })(), "ReferenceError,TypeError");
        

;__ce.end(undefined);
