/*---
description: js_interpreter trailing_commas::should_work_with_method_calls
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {
            add: function(a, b) {
              return a + b;
            }
          };
          checkEval(obj.add(5, 10,), "15");
        

;__ce.end(undefined);
