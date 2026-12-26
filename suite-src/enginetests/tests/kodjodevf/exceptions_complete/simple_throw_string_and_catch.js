/*---
description: js_interpreter exceptions_complete::simple_throw_string_and_catch
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
  
          checkEval((function() {
            try {
              throw "test error";
            } catch (e) {
              return e;
            }
          })(), "test error");
        

;__ce.end(undefined);
