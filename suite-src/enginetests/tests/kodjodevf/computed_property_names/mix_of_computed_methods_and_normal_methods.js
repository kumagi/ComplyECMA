/*---
description: js_interpreter computed_property_names::mix_of_computed_methods_and_normal_methods
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const methodName = "computed";
          const obj = {
            normal() { return "normalMethod"; },
            [methodName]() { return "computedMethod"; }
          };
;
checkEval(obj.normal(), "normalMethod");
checkEval(obj.computed(), "computedMethod");

;__ce.end(undefined);
