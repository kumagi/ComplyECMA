/*---
description: js_interpreter getters_setters::should_detect_getter_only_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let obj = {
            get readOnly() { return 'read-only'; }
          };
          let desc = Object.getOwnPropertyDescriptor(obj, 'readOnly');
          checkEval(desc.set === undefined, "true");
        

;__ce.end(undefined);
