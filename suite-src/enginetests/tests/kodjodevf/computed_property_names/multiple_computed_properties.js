/*---
description: js_interpreter computed_property_names::multiple_computed_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const key1 = "first";
          const key2 = "second";
          const obj = {
            [key1]: "value1",
            [key2]: "value2",
            normal: "value3"
          };
;
checkEval(obj.first, "value1");
checkEval(obj.second, "value2");
checkEval(obj.normal, "value3");

;__ce.end(undefined);
