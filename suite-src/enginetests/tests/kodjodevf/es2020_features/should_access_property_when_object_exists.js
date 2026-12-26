/*---
description: js_interpreter es2020_features::should_access_property_when_object_exists
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = { name: 'John' };
          const value = obj?.name;
          checkEval(value, "John");
        

;__ce.end(undefined);
