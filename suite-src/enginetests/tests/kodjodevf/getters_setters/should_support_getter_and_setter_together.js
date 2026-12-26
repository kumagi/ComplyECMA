/*---
description: js_interpreter getters_setters::should_support_getter_and_setter_together
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let obj = {
            _value: 0,
            get value() {
              return this._value * 2;
            },
            set value(val) {
              this._value = val;
            }
          };
          obj.value = 21;
          checkEval(obj.value, "42");
        

;__ce.end(undefined);
