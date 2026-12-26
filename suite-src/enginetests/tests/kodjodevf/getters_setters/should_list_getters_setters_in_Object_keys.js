/*---
description: js_interpreter getters_setters::should_list_getters_setters_in_Object_keys
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let obj = {
            regular: 1,
            get computed() { return 2; }
          };
          checkEval(Object.keys(obj).length, "2");
        

;__ce.end(undefined);
