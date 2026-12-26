/*---
description: js_interpreter computed_property_names::ternary_expression_as_property_key
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const flag = true;
          const obj = {
            [flag ? "keyA" : "keyB"]: "value"
          };
          checkEval(obj.keyA, "value");
        

;__ce.end(undefined);
