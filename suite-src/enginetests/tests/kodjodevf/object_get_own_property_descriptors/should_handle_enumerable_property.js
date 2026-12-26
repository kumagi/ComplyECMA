/*---
description: js_interpreter object_get_own_property_descriptors::should_handle_enumerable_property
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {visible: true};
          const descriptors = Object.getOwnPropertyDescriptors(obj);
          checkEval(descriptors.visible.enumerable === true, "true");
        

;__ce.end(undefined);
