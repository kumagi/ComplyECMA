/*---
description: js_interpreter class_constructor::Constructor_returning_primitive_should_return_instance
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        class PrimitiveReturn {
          constructor(value) {
            this.value = value;
            return 123; // primitive return should be ignored
          }
        }
        
        var result = new PrimitiveReturn(42);
        checkEval(result.value, "42");
      

;__ce.end(undefined);
