/*---
description: js_interpreter assignment_operators::computed_property_assignment
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var obj = {x: 20, y: 30};
          var prop = "x";
          obj[prop] += 10;
          checkEval(obj.x, "30");
        

;__ce.end(undefined);
