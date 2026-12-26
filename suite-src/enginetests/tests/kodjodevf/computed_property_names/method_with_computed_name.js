/*---
description: js_interpreter computed_property_names::method_with_computed_name
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const methodName = "greet";
          const obj = {
            [methodName]() {
              return "Hello!";
            }
          };
          checkEval(obj.greet(), "Hello!");
        

;__ce.end(undefined);
