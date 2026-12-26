/*---
description: js_interpreter class_constructor::Multiple_instances
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        class Counter {
          constructor() {
            this.count = 0;
          }
          
          increment() {
            this.count = this.count + 1;
            return this.count;
          }
        }
        
        var c1 = new Counter();
        var c2 = new Counter();
        c1.increment();
        c1.increment();
        c2.increment();
        checkEval(c1.count + " " + c2.count, "2 1");
      

;__ce.end(undefined);
