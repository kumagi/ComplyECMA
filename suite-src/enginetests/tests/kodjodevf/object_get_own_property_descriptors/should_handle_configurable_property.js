/*---
description: js_interpreter object_get_own_property_descriptors::should_handle_configurable_property
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {prop: 1};
          const descriptors = Object.getOwnPropertyDescriptors(obj);
          checkEval(descriptors.prop.configurable === true, "true");
        

;__ce.end(undefined);
