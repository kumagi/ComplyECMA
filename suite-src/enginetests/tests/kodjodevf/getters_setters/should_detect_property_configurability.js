/*---
description: js_interpreter getters_setters::should_detect_property_configurability
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let obj = {};
          Object.defineProperty(obj, 'configurable', {
            get: function() { return 'yes'; },
            configurable: true
          });
          Object.defineProperty(obj, 'nonConfigurable', {
            get: function() { return 'no'; },
            configurable: false
          });
          
          let desc1 = Object.getOwnPropertyDescriptor(obj, 'configurable');
          let desc2 = Object.getOwnPropertyDescriptor(obj, 'nonConfigurable');
          checkEval(desc1.configurable && !desc2.configurable, "true");
        

;__ce.end(undefined);
