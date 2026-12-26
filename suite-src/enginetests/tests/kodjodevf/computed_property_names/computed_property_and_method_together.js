/*---
description: js_interpreter computed_property_names::computed_property_and_method_together
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const key = "data";
          const obj = {
            [key]: "value",
            [key + "Method"]() {
              return this[key];
            }
          };
;
checkEval(obj.data, "value");
checkEval(obj.dataMethod(), "value");

;__ce.end(undefined);
