/*---
description: js_interpreter complete_es5::Try_Catch_Exception_Propagation
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        try {
          throw "unhandled error";
        } catch (e) {
          // Exception handled
        }

        checkEval("success", "success");
      

;__ce.end(undefined);
