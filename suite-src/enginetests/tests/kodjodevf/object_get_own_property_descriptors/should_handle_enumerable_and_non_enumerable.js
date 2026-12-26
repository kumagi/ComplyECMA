/*---
description: js_interpreter object_get_own_property_descriptors::should_handle_enumerable_and_non_enumerable
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {visible: 1};
          Object.defineProperty(obj, 'hidden', {
            value: 2,
            enumerable: false
          });
          const descriptors = Object.getOwnPropertyDescriptors(obj);
          checkEval(descriptors.visible.enumerable === true &&
          descriptors.hidden.enumerable === false, "true");
        

;__ce.end(undefined);
