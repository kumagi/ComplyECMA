/*---
description: js_interpreter complete_prototype_system::valueOf_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var obj = {x: 42};
          checkEval(obj.valueOf() === obj, "true");
        

;__ce.end(undefined);
