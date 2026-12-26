/*---
description: js_interpreter private_methods_static_fields::Public_static_field
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          class Counter {
            static count = 0;
            
            constructor() {
              Counter.count++;
            }
          }
          
          new Counter();
          new Counter();
          new Counter();
          checkEval(Counter.count, "3");
        

;__ce.end(undefined);
