/*---
description: js_interpreter global_functions::global_var_cache_follows_descriptor_changes
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var seen;
          (1, eval)('var gvar1');

          gvar1 = 1;
          Object.defineProperty(globalThis, 'gvar1', { writable: false });
          gvar1 = 2;
          const afterReadonly = gvar1;

          Object.defineProperty(globalThis, 'gvar1', {
            get: function() { return 'hello'; },
            set: function(v) { seen = v; }
          });
          const getterValue = gvar1;
          gvar1 = 3;

          Object.defineProperty(globalThis, 'gvar1', {
            value: 4,
            writable: true,
            configurable: true
          });
          delete gvar1;
          let deletedThrows = false;
          try {
            gvar1;
          } catch (e) {
            deletedThrows = e instanceof ReferenceError;
          }
          gvar1 = 5;

          checkEval([afterReadonly, getterValue, seen, deletedThrows, gvar1], "1,hello,3,true,5");
        

;__ce.end(undefined);
