/*---
description: js_interpreter private_methods_static_fields::Private_getter
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          class User {
            #firstName;
            #lastName;
            
            constructor(first, last) {
              this.#firstName = first;
              this.#lastName = last;
            }
            
            get #fullName() {
              return this.#firstName + ' ' + this.#lastName;
            }
            
            getDisplayName() {
              return this.#fullName;
            }
          }
          
          const user = new User('John', 'Doe');
          checkEval(user.getDisplayName(), "John Doe");
        

;__ce.end(undefined);
