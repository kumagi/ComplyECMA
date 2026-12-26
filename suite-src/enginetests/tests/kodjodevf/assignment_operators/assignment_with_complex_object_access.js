/*---
description: js_interpreter assignment_operators::assignment_with_complex_object_access
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var data = {
            items: [
              {value: 10},
              {value: 20},
              {value: 30}
            ]
          };
          data.items[1].value += 5;
          checkEval(data.items[1].value, "25");
        

;__ce.end(undefined);
