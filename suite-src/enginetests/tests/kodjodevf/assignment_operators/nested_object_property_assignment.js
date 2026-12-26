/*---
description: js_interpreter assignment_operators::nested_object_property_assignment
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var obj = {nested: {value: 5}};
          obj.nested.value *= 4;
          checkEval(obj.nested.value, "20");
        

;__ce.end(undefined);
