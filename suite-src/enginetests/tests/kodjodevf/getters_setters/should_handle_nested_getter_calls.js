/*---
description: js_interpreter getters_setters::should_handle_nested_getter_calls
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let obj = {
            _level1: {
              _level2: {
                _value: 42
              }
            },
            get level1() {
              return this._level1;
            },
            get deepValue() {
              return this.level1._level2._value;
            }
          };
          checkEval(obj.deepValue, "42");
        

;__ce.end(undefined);
