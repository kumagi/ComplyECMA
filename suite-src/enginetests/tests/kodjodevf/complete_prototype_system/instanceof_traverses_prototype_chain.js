/*---
description: js_interpreter complete_prototype_system::instanceof_traverses_prototype_chain
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function Animal() {}
          function Dog() {}
          Dog.prototype = new Animal();
          
          var dog = new Dog();
          var results = [];
          results.push(dog instanceof Dog);
          results.push(dog instanceof Animal);
          results.push(dog instanceof Object);
          checkEval(results.join(','), "true,true,true");
        

;__ce.end(undefined);
