/*---
description: js_interpreter object_get_own_property_descriptors::should_include_all_descriptor_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {prop: 42};
          const descriptors = Object.getOwnPropertyDescriptors(obj);
          const desc = descriptors.prop;
          checkEval(desc.value === 42 &&
          desc.writable === true &&
          desc.enumerable === true &&
          desc.configurable === true, "true");
        

;__ce.end(undefined);
