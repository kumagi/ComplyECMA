/*---
description: js_interpreter class_constructor::Constructor_with_methods
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        class Person {
          constructor(name, age) {
            this.name = name;
            this.age = age;
          }
          
          getInfo() {
            return this.name + " is " + this.age + " years old";
          }
        }
        
        var person = new Person("Bob", 25);
        checkEval(person.getInfo(), "Bob is 25 years old");
      

;__ce.end(undefined);
