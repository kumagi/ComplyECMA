/*---
description: js_interpreter computed_property_names::numeric_computed_property_key
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {
            [42]: "answer"
          };
          checkEval(obj[42], "answer");
        

;__ce.end(undefined);
