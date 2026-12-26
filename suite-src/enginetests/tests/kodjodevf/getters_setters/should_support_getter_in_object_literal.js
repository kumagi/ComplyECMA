/*---
description: js_interpreter getters_setters::should_support_getter_in_object_literal
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let obj = {
            _value: 10,
            get value() {
              return this._value;
            }
          };
          checkEval(obj.value, "10");
        

;__ce.end(undefined);
