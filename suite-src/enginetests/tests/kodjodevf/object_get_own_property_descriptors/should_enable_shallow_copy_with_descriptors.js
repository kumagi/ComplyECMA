/*---
description: js_interpreter object_get_own_property_descriptors::should_enable_shallow_copy_with_descriptors
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const original = {
            value: 42,
            _internal: 0,
            get doubled() { return this.value * 2; }
          };
          
          const copy = Object.defineProperties(
            {},
            Object.getOwnPropertyDescriptors(original)
          );
          
          checkEval(copy.value === 42 && copy.doubled === 84, "true");
        

;__ce.end(undefined);
