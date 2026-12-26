/*---
description: js_interpreter getters_setters::should_support_Object_defineProperty_with_both_get_and_set
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let obj = {};
          Object.defineProperty(obj, 'temperature', {
            get: function() {
              return this._celsius || 0;
            },
            set: function(celsius) {
              this._celsius = celsius;
            }
          });
          obj.temperature = 25;
          checkEval(obj.temperature, "25");
        

;__ce.end(undefined);
