/*---
description: js_interpreter computed_property_names::simple_variable_as_property_key
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const key = "dynamicKey";
          const obj = {
            [key]: "value"
          };
          checkEval(obj.dynamicKey, "value");
        

;__ce.end(undefined);
