/*---
description: js_interpreter object_get_own_property_descriptors::should_preserve_property_attributes_when_copying
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const original = {};
          Object.defineProperty(original, 'readonly', {
            value: 10,
            writable: false,
            enumerable: true,
            configurable: true
          });
          
          const copy = Object.defineProperties(
            {},
            Object.getOwnPropertyDescriptors(original)
          );
          
          const desc = Object.getOwnPropertyDescriptor(copy, 'readonly');
          checkEval(desc.writable === false && desc.value === 10, "true");
        

;__ce.end(undefined);
