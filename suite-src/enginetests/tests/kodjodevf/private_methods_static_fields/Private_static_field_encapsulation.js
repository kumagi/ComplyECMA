/*---
description: js_interpreter private_methods_static_fields::Private_static_field_encapsulation
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          class Logger {
            static #logs = [];
            
            static log(message) {
              Logger.#logs.push(message);
            }
            
            static getLogCount() {
              return Logger.#logs.length;
            }
            
            static clear() {
              Logger.#logs = [];
            }
          }
          
          Logger.log('Message 1');
          Logger.log('Message 2');
          Logger.log('Message 3');
          const count = Logger.getLogCount();
          Logger.clear();
          checkEval([count, Logger.getLogCount()], "3,0");
        

;__ce.end(undefined);
