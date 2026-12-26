/*---
description: js_interpreter private_methods_static_fields::Basic_private_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          class Person {
            #name;
            
            constructor(name) {
              this.#name = name;
            }
            
            #formatName() {
              return this.#name.toUpperCase();
            }
            
            getFormattedName() {
              return this.#formatName();
            }
          }
          
          const person = new Person('alice');
          checkEval(person.getFormattedName(), "ALICE");
        

;__ce.end(undefined);
