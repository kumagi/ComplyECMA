/*---
description: js_interpreter getters_setters::Override_de_getter_dans_objet_dérivé
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var parent = {};
          Object.defineProperty(parent, 'prop', {
            get: function() { return 'parent'; }
          });
          
          var child = Object.create(parent);
          Object.defineProperty(child, 'prop', {
            get: function() { return 'child'; }
          });
          
          checkEval(child.prop, "child");
        

;__ce.end(undefined);
