/*---
description: js_interpreter object_get_own_property_descriptors::should_handle_non_configurable_property
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {};
          Object.defineProperty(obj, 'fixed', {
            value: 100,
            writable: true,
            enumerable: true,
            configurable: false
          });
          const descriptors = Object.getOwnPropertyDescriptors(obj);
          checkEval(descriptors.fixed.configurable === false, "true");
        

;__ce.end(undefined);
