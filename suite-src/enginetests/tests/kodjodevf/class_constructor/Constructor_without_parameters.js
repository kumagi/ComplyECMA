/*---
description: js_interpreter class_constructor::Constructor_without_parameters
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        class Empty {
          constructor() {
            this.value = "empty";
          }
        }
        
        var obj = new Empty();
        checkEval(obj.value, "empty");
      

;__ce.end(undefined);
