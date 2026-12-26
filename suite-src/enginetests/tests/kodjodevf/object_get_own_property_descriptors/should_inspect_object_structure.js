/*---
description: js_interpreter object_get_own_property_descriptors::should_inspect_object_structure
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {
            public: 'visible',
            _private: 'hidden'
          };
          Object.defineProperty(obj, 'secret', {
            value: 42,
            enumerable: false
          });
          
          const descriptors = Object.getOwnPropertyDescriptors(obj);
          const allKeys = Object.keys(descriptors);
          
          checkEval(allKeys.length === 3 &&
          allKeys.includes('public') &&
          allKeys.includes('_private') &&
          allKeys.includes('secret'), "true");
        

;__ce.end(undefined);
