/*---
description: js_interpreter exceptions_complete::throw_number_and_catch
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          checkEval((function() {
            try {
              throw 42;
            } catch (e) {
              return e;
            }
          })(), "42");
        

;__ce.end(undefined);
