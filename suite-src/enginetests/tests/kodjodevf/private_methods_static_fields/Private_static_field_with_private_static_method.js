/*---
description: js_interpreter private_methods_static_fields::Private_static_field_with_private_static_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          class IDGenerator {
            static #counter = 0;
            
            static #increment() {
              return ++IDGenerator.#counter;
            }
            
            static generateID() {
              return 'ID_' + IDGenerator.#increment();
            }
          }
          
          const id1 = IDGenerator.generateID();
          const id2 = IDGenerator.generateID();
          const id3 = IDGenerator.generateID();
          checkEval([id1, id2, id3], "ID_1,ID_2,ID_3");
        

;__ce.end(undefined);
