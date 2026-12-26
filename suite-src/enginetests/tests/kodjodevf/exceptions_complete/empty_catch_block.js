/*---
description: js_interpreter exceptions_complete::empty_catch_block
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          checkEval((function() {
            try {
              throw "error";
            } catch (e) {
              // empty catch
            }
            return "after";
          })(), "after");
        

;__ce.end(undefined);
