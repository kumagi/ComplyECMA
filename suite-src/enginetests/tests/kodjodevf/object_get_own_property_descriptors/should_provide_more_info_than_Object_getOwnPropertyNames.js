/*---
description: js_interpreter object_get_own_property_descriptors::should_provide_more_info_than_Object_getOwnPropertyNames
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {prop: 42};
          const names = Object.getOwnPropertyNames(obj);
          const descriptors = Object.getOwnPropertyDescriptors(obj);
          
          checkEval(names.length === 1 &&
          Object.keys(descriptors).length === 1 &&
          typeof descriptors.prop.value !== 'undefined', "true");
        

;__ce.end(undefined);
