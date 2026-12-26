/*---
description: js_interpreter computed_property_names::method_with_parameters_and_computed_name
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const operation = "add";
          const obj = {
            [operation](a, b) {
              return a + b;
            }
          };
          checkEval(obj.add(5, 3), "8");
        

;__ce.end(undefined);
