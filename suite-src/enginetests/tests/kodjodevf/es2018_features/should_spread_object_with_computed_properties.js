/*---
description: js_interpreter es2018_features::should_spread_object_with_computed_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const key = 'dynamicKey';
          const obj = { [key]: 'value' };
          const result = { ...obj };
          checkEval(result.dynamicKey, "value");
        

;__ce.end(undefined);
