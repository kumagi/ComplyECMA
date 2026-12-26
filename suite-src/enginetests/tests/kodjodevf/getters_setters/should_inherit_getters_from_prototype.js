/*---
description: js_interpreter getters_setters::should_inherit_getters_from_prototype
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function Parent() {
            this._value = 0;
          }
          Object.defineProperty(Parent.prototype, 'value', {
            get: function() { return this._value; },
            set: function(val) { this._value = val; }
          });
          
          let child = new Parent();
          child.value = 42;
          checkEval(child.value, "42");
        

;__ce.end(undefined);
