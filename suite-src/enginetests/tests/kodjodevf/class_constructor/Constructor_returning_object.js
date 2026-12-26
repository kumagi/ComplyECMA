/*---
description: js_interpreter class_constructor::Constructor_returning_object
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        class CustomReturn {
          constructor(value) {
            this.value = value;
            return { custom: true, value: value };
          }
        }
        
        var result = new CustomReturn(42);
        checkEval(result.custom + " " + result.value, "true 42");
      

;__ce.end(undefined);
