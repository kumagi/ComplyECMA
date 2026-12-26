/*---
description: js_interpreter private_methods_static_fields::Basic_private_static_field
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          class DatabaseConnection {
            static #instanceCount = 0;
            
            constructor() {
              DatabaseConnection.#instanceCount++;
            }
            
            static getInstanceCount() {
              return DatabaseConnection.#instanceCount;
            }
          }
          
          new DatabaseConnection();
          new DatabaseConnection();
          checkEval(DatabaseConnection.getInstanceCount(), "2");
        

;__ce.end(undefined);
