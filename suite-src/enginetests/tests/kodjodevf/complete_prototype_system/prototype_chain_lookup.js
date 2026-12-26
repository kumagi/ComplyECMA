/*---
description: js_interpreter complete_prototype_system::prototype_chain_lookup
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function Animal(name) {
            this.name = name;
          }
          Animal.prototype.speak = function() {
            return this.name + " makes a sound";
          };
          
          function Dog(name) {
            Animal.call(this, name);
          }
          Dog.prototype = Object.create(Animal.prototype);
          Dog.prototype.constructor = Dog;
          Dog.prototype.bark = function() {
            return this.name + " barks";
          };
          
          var dog = new Dog("Rex");
          var results = [];
          results.push(dog.name);
          results.push(dog.speak());
          results.push(dog.bark());
          checkEval(results.join('|'), "Rex|Rex makes a sound|Rex barks");
        

;__ce.end(undefined);
