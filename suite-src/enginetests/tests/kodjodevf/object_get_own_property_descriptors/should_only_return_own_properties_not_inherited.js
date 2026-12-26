/*---
description: js_interpreter object_get_own_property_descriptors::should_only_return_own_properties_not_inherited
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const proto = {inherited: 1};
          const obj = Object.create(proto);
          obj.own = 2;
          const descriptors = Object.getOwnPropertyDescriptors(obj);
          checkEval(Object.keys(descriptors).length === 1 &&
          'own' in descriptors &&
          !('inherited' in descriptors), "true");
        

;__ce.end(undefined);
