/*---
description: js_interpreter object_get_own_property_descriptors::should_return_descriptors_for_simple_object
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {a: 1, b: 2};
          const descriptors = Object.getOwnPropertyDescriptors(obj);
          checkEval(Object.keys(descriptors).length === 2 &&
          descriptors.a.value === 1 &&
          descriptors.b.value === 2, "true");
        

;__ce.end(undefined);
