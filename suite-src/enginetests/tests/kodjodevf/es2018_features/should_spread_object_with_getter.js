/*---
description: js_interpreter es2018_features::should_spread_object_with_getter
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = { 
            _value: 10,
            get value() { return this._value * 2; }
          };
          const copy = { ...obj };
          checkEval(copy.value, "20");
        

;__ce.end(undefined);
