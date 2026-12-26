/*---
description: js_interpreter es2022_complete::static_block_runs_before_constructor
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          class Order {
            static initialized = false;
            
            static {
              this.initialized = true;
            }
            
            constructor() {
              this.wasInitialized = Order.initialized;
            }
          }
          
          const obj = new Order();
          checkEval(obj.wasInitialized, "true");
        

;__ce.end(undefined);
