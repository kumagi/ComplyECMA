/*---
description: js_interpreter object_get_own_property_descriptors::should_handle_property_names_with_special_characters
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {
            'normal': 1,
            'with-dash': 2,
            'with space': 3,
            '123numeric': 4
          };
          const descriptors = Object.getOwnPropertyDescriptors(obj);
          checkEval(Object.keys(descriptors).length === 4, "true");
        

;__ce.end(undefined);
