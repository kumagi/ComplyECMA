/*---
description: js_interpreter getters_setters::should_support_Object_getOwnPropertyDescriptor
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let obj = {
            get value() { return 42; }
          };
          let desc = Object.getOwnPropertyDescriptor(obj, 'value');
          checkEval(typeof desc.get, "function");
        

;__ce.end(undefined);
