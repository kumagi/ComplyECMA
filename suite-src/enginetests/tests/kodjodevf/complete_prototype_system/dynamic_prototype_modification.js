/*---
description: js_interpreter complete_prototype_system::dynamic_prototype_modification
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function MyClass() {}
          var obj = new MyClass();
          
          // Add a method to the prototype after creation
          MyClass.prototype.newMethod = function() {
            return "new method called";
          };
          
          checkEval(obj.newMethod(), "new method called");
        

;__ce.end(undefined);
