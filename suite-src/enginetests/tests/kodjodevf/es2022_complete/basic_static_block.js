/*---
description: js_interpreter es2022_complete::basic_static_block
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          class MyClass {
            static value;
            
            static {
              this.value = 42;
            }
          }
          
          checkEval(MyClass.value, "42");
        

;__ce.end(undefined);
