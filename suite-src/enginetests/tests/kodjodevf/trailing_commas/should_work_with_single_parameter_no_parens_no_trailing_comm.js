/*---
description: js_interpreter trailing_commas::should_work_with_single_parameter_no_parens_no_trailing_comm
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const double = x => x * 2;
          double(7);
;
          const sum = (a, b, c,) => a + b + c;
          checkEval(sum(1, 2, 3), "6");
        

;__ce.end(undefined);
