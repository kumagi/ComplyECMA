/*---
description: js_interpreter es2022_complete::static_block_with_private_static_field
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          class Private {
            static #secret = 0;
            static value;
            
            static {
              this.#secret = 100;
              this.value = this.#secret + 50;
            }
          }
          
          checkEval(Private.value, "150");
        

;__ce.end(undefined);
