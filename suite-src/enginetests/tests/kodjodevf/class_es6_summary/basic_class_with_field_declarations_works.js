/*---
description: js_interpreter class_es6_summary::basic_class_with_field_declarations_works
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        class SimpleClass {
          publicField = "default";
          
          constructor(value) {
            this.publicField = value;
          }
          
          getValue() {
            return this.publicField;
          }
        }
        
        let instance = new SimpleClass("test");
        checkEval(instance.getValue(), "test");
      

;__ce.end(undefined);
