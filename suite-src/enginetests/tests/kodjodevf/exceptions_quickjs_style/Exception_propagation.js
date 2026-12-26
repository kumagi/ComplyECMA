/*---
description: js_interpreter exceptions_quickjs_style::Exception_propagation
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        checkEval((function() {
          function level1() {
            throw { name: "CustomError", message: "Deep error" };
          }
          
          function level2() {
            return level1();
          }
          
          function level3() {
            return level2();
          }
          
          try {
            level3();
          } catch (e) {
            return e.name + ": " + e.message;
          }
        })(), "CustomError: Deep error");
      

;__ce.end(undefined);
