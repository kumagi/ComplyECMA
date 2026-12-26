/*---
description: js_interpreter object_get_own_property_descriptors::should_have_enumerable_configurable_for_accessors
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {
            get prop() { return 42; }
          };
          const descriptors = Object.getOwnPropertyDescriptors(obj);
          checkEval(typeof descriptors.prop.enumerable === 'boolean' &&
          typeof descriptors.prop.configurable === 'boolean', "true");
        

;__ce.end(undefined);
