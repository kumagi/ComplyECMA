/*---
description: js_interpreter object_get_own_property_descriptors::should_be_more_complete_than_Object_keys
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {visible: 1};
          Object.defineProperty(obj, 'hidden', {
            value: 2,
            enumerable: false
          });
          
          const keys = Object.keys(obj);
          const descriptors = Object.getOwnPropertyDescriptors(obj);
          
          checkEval(keys.length === 1 &&
          Object.keys(descriptors).length === 2, "true");
        

;__ce.end(undefined);
