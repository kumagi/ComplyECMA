/*---
description: js_interpreter object_get_own_property_descriptors::should_return_empty_object_for_empty_object
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {};
          const descriptors = Object.getOwnPropertyDescriptors(obj);
          checkEval(Object.keys(descriptors).length === 0, "true");
        

;__ce.end(undefined);
