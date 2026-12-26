/*---
description: js_interpreter computed_property_names::template_literal_as_property_key
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

          const prefix = "prop";
          const obj = {
            [`${prefix}Name`]: "value"
          };
          checkEval(obj.propName, "value");
        

;__ce.end(undefined);
