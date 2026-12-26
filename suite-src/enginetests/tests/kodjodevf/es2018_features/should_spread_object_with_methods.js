/*---
description: js_interpreter es2018_features::should_spread_object_with_methods
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = { 
            value: 42,
            getValue() { return this.value; }
          };
          const copy = { ...obj };
          checkEval(copy.getValue(), "42");
        

;__ce.end(undefined);
