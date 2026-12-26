/*---
description: js_interpreter getters_setters::should_support_Object_defineProperty_with_setter
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let obj = { _value: 0 };
          Object.defineProperty(obj, 'value', {
            set: function(val) {
              this._value = val * 2;
            }
          });
          obj.value = 25;
          checkEval(obj._value, "50");
        

;__ce.end(undefined);
