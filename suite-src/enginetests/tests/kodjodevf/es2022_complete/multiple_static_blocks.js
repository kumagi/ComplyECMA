/*---
description: js_interpreter es2022_complete::multiple_static_blocks
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          class Multi {
            static a;
            static b;
            
            static {
              this.a = 10;
            }
            
            static {
              this.b = this.a * 2;
            }
          }
          
          checkEval(Multi.a + Multi.b, "30");
        

;__ce.end(undefined);
