/*---
description: js_interpreter object_get_own_property_descriptors::each_property_descriptor_matches_getOwnPropertyDescriptor
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {a: 1, b: 2};
          const descriptors = Object.getOwnPropertyDescriptors(obj);
          const descA = Object.getOwnPropertyDescriptor(obj, 'a');
          
          checkEval(descriptors.a.value === descA.value &&
          descriptors.a.writable === descA.writable &&
          descriptors.a.enumerable === descA.enumerable &&
          descriptors.a.configurable === descA.configurable, "true");
        

;__ce.end(undefined);
