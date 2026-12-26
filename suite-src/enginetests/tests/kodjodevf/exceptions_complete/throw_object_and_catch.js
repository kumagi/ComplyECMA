/*---
description: js_interpreter exceptions_complete::throw_object_and_catch
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          checkEval((function() {
            try {
              throw { message: "error object", code: 500 };
            } catch (e) {
              return e.message + ":" + e.code;
            }
          })(), "error object:500");
        

;__ce.end(undefined);
