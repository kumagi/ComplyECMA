/*---
description: js_interpreter computed_property_names::number_expression_as_property_key
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {
            [1 + 1]: "value"
          };
          checkEval(obj[2], "value");
        

;__ce.end(undefined);
