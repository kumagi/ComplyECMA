/*---
description: js_interpreter getters_setters::Héritage_de_getters_setters
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          // Create a prototype with getter/setter
          var proto = {};
          Object.defineProperty(proto, 'value', {
            get: function() { return this._value || 0; },
            set: function(v) { this._value = v; }
          });
          
          // Create an object that inherits from the prototype
          var obj = Object.create(proto);
          
          // Test accessing the inherited getter
          obj.value = 100;
          checkEval(obj.value, "100");
        

;__ce.end(undefined);
