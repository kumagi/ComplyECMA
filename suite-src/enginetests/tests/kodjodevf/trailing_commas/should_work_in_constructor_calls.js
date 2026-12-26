/*---
description: js_interpreter trailing_commas::should_work_in_constructor_calls
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          class Point {
            constructor(x, y) {
              this.x = x;
              this.y = y;
            }
          }
          const p = new Point(10, 20,);
          checkEval(p.x + p.y, "30");
        

;__ce.end(undefined);
