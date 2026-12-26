/*---
description: js_interpreter class_new_features::basic_class_still_works
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        class SimpleClass {
          constructor(name) {
            this.name = name;
          }
          
          getName() {
            return this.name;
          }
        }
        
        let instance = new SimpleClass("test");
        checkEval(instance.getName(), "test");
      

;__ce.end(undefined);
