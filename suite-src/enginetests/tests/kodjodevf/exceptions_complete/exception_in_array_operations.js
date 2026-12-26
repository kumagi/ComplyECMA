/*---
description: js_interpreter exceptions_complete::exception_in_array_operations
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          checkEval((function() {
            try {
              let arr = [1, 2, 3];
              arr.forEach(function(item) {
                if (item === 2) throw "stop at " + item;
              });
            } catch (e) {
              return e;
            }
          })(), "stop at 2");
        

;__ce.end(undefined);
