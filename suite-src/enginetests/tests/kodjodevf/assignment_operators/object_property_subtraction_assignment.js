/*---
description: js_interpreter assignment_operators::object_property_subtraction_assignment
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var obj = {value: 100};
          obj.value -= 25;
          checkEval(obj.value, "75");
        

;__ce.end(undefined);
