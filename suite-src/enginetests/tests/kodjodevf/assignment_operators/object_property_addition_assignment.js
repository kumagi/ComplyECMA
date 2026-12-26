/*---
description: js_interpreter assignment_operators::object_property_addition_assignment
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var obj = {count: 10};
          obj.count += 5;
          checkEval(obj.count, "15");
        

;__ce.end(undefined);
