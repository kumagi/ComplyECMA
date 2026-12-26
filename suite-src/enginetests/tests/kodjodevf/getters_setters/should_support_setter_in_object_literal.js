/*---
description: js_interpreter getters_setters::should_support_setter_in_object_literal
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let obj = {
            _value: 0,
            set value(val) {
              this._value = val;
            }
          };
          obj.value = 42;
          checkEval(obj._value, "42");
        

;__ce.end(undefined);
