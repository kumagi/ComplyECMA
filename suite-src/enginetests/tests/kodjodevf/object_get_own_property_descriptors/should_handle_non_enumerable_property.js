/*---
description: js_interpreter object_get_own_property_descriptors::should_handle_non_enumerable_property
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {};
          Object.defineProperty(obj, 'hidden', {
            value: 42,
            writable: true,
            enumerable: false,
            configurable: true
          });
          const descriptors = Object.getOwnPropertyDescriptors(obj);
          checkEval(descriptors.hidden.enumerable === false, "true");
        

;__ce.end(undefined);
