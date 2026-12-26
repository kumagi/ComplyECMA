/*---
description: js_interpreter getters_setters::should_override_inherited_getters
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function Parent() {}
          Object.defineProperty(Parent.prototype, 'value', {
            get: function() { return 'parent'; }
          });
          
          let child = new Parent();
          Object.defineProperty(child, 'value', {
            get: function() { return 'child'; }
          });
          
          checkEval(child.value, "child");
        

;__ce.end(undefined);
