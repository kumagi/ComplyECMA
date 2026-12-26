/*---
description: js_interpreter getters_setters::should_support_Object_defineProperty_with_getter
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let obj = { _value: 100 };
          Object.defineProperty(obj, 'value', {
            get: function() {
              return this._value;
            }
          });
          checkEval(obj.value, "100");
        

;__ce.end(undefined);
