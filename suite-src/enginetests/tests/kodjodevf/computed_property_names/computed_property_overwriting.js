/*---
description: js_interpreter computed_property_names::computed_property_overwriting
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const key = "prop";
          const obj = {
            [key]: "first",
            [key]: "second"
          };
          checkEval(obj.prop, "second");
        

;__ce.end(undefined);
