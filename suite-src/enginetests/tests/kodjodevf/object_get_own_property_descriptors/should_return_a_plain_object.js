/*---
description: js_interpreter object_get_own_property_descriptors::should_return_a_plain_object
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {a: 1};
          const descriptors = Object.getOwnPropertyDescriptors(obj);
          checkEval(typeof descriptors === 'object' && descriptors !== null, "true");
        

;__ce.end(undefined);
