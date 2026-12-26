/*---
description: js_interpreter object_get_own_property_descriptors::should_not_have_value_writable_for_accessors
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {
            get prop() { return 42; }
          };
          const descriptors = Object.getOwnPropertyDescriptors(obj);
          checkEval(descriptors.prop.value === undefined &&
          descriptors.prop.writable === undefined, "true");
        

;__ce.end(undefined);
