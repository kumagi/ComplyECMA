/*---
description: js_interpreter exceptions_complete::throw_Error_object
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          checkEval((function() {
            try {
              let err = { name: "CustomError", message: "Something went wrong" };
              throw err;
            } catch (e) {
              return e.name + ": " + e.message;
            }
          })(), "CustomError: Something went wrong");
        

;__ce.end(undefined);
