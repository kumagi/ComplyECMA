/*---
description: js_interpreter class_constructor::Inheritance_with_constructors
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        class Animal {
          constructor(name) {
            this.name = name;
          }
          
          speak() {
            return this.name + " makes a sound";
          }
        }
        
        class Dog extends Animal {
          constructor(name, breed) {
            super(name);
            this.breed = breed;
          }
          
          speak() {
            return this.name + " barks";
          }
        }
        
        var dog = new Dog("Rex", "Golden Retriever");
        checkEval(dog.name + " " + dog.breed + " " + dog.speak(), "Rex Golden Retriever Rex barks");
      

;__ce.end(undefined);
