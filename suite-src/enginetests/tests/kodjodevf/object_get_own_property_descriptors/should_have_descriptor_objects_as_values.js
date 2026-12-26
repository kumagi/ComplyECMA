/*---
description: js_interpreter object_get_own_property_descriptors::should_have_descriptor_objects_as_values
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {a: 1, b: 2};
          const descriptors = Object.getOwnPropertyDescriptors(obj);
          checkEval(typeof descriptors.a === 'object' &&
          typeof descriptors.b === 'object', "true");
        

;__ce.end(undefined);
