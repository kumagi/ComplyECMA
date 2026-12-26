/*---
description: js_interpreter getters_setters::should_detect_setter_only_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let obj = {};
          Object.defineProperty(obj, 'writeOnly', {
            set: function(val) { this._hidden = val; }
          });
          let desc = Object.getOwnPropertyDescriptor(obj, 'writeOnly');
          checkEval(desc.get === undefined && typeof desc.set === 'function', "true");
        

;__ce.end(undefined);
