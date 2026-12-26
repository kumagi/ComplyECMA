/*---
description: js_interpreter es2022_complete::Static_block_with_Array_at
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          class ArrayProcessor {
            static values = [10, 20, 30, 40, 50];
            static last;
            
            static {
              this.last = this.values.at(-1);
            }
          }
          
          checkEval(ArrayProcessor.last, "50");
        

;__ce.end(undefined);
