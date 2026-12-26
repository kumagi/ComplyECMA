/*---
description: js_interpreter object_get_own_property_descriptors::each_descriptor_should_have_correct_keys
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {prop: 42};
          const descriptors = Object.getOwnPropertyDescriptors(obj);
          const desc = descriptors.prop;
          checkEval('value' in desc &&
          'writable' in desc &&
          'enumerable' in desc &&
          'configurable' in desc, "true");
        

;__ce.end(undefined);
