/*---
description: js_interpreter computed_property_names::mix_of_computed_and_normal_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const key = "dynamic";
          const obj = {
            normal: "value1",
            [key]: "value2",
            another: "value3",
            [key + "2"]: "value4"
          };
;
checkEval(obj.normal, "value1");
checkEval(obj.dynamic, "value2");
checkEval(obj.another, "value3");
checkEval(obj.dynamic2, "value4");

;__ce.end(undefined);
