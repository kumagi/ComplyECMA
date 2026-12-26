/*---
description: js_interpreter private_fields::Basic_private_field
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        class Person {
          #name;
          
          constructor(name) {
            this.#name = name;
          }
          
          getName() {
            return this.#name;
          }
        }
        
        var person = new Person('Alice');
        checkEval(person.getName(), "Alice");
      

;__ce.end(undefined);
