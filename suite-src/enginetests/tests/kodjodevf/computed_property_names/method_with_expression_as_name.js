/*---
description: js_interpreter computed_property_names::method_with_expression_as_name
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const prefix = "get";
          const obj = {
            [prefix + "Name"]() {
              return "John";
            }
          };
          checkEval(obj.getName(), "John");
        

;__ce.end(undefined);
