/*---
description: js_interpreter generator_yield::should_yield_inside_if_statement
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function* conditional(flag) {
          if (flag) {
            yield 'yes';
          } else {
            yield 'no';
          }
          yield 'done';
        }
        
        const g1 = conditional(true);
        g1.next().value;
;
        function* conditional(flag) {
          if (flag) {
            yield 'yes';
          } else {
            yield 'no';
          }
          yield 'done';
        }
        
        const g2 = conditional(false);
        checkEval(g2.next().value, "no");
      

;__ce.end(undefined);
