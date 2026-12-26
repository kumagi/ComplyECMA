/*---
description: js_interpreter getters_setters::Chaîne_de_prototypes
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var grand = {};
          Object.defineProperty(grand, 'inherited', {
            get: function() { return 'grand'; }
          });
          
          var parent = Object.create(grand);
          var child = Object.create(parent);
          
          checkEval(child.inherited, "grand");
        

;__ce.end(undefined);
