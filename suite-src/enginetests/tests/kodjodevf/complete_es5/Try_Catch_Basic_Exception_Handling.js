/*---
description: js_interpreter complete_es5::Try_Catch_Basic_Exception_Handling
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var result = 0;

        try {
          throw "test error";
        } catch (e) {
          result = 42;
        }

        checkEval(result, "42");
      

;__ce.end(undefined);
