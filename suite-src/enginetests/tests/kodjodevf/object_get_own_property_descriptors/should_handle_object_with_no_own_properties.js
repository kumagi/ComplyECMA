/*---
description: js_interpreter object_get_own_property_descriptors::should_handle_object_with_no_own_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = Object.create({inherited: 1});
          const descriptors = Object.getOwnPropertyDescriptors(obj);
          checkEval(Object.keys(descriptors).length === 0, "true");
        

;__ce.end(undefined);
