/*---
description: js_interpreter object_get_own_property_descriptors::should_handle_writable_property
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {};
          Object.defineProperty(obj, 'writable', {
            value: 10,
            writable: true,
            enumerable: true,
            configurable: true
          });
          const descriptors = Object.getOwnPropertyDescriptors(obj);
          checkEval(descriptors.writable.writable === true, "true");
        

;__ce.end(undefined);
