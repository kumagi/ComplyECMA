/*---
description: js_interpreter object_get_own_property_descriptors::should_handle_non_writable_property
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {};
          Object.defineProperty(obj, 'readonly', {
            value: 10,
            writable: false,
            enumerable: true,
            configurable: true
          });
          const descriptors = Object.getOwnPropertyDescriptors(obj);
          checkEval(descriptors.readonly.writable === false, "true");
        

;__ce.end(undefined);
