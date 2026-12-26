/*---
description: js_interpreter trailing_commas::should_work_with_arrow_function_and_block_body
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const compute = (x, y,) => {
            const result = x + y;
            return result * 2;
          };
          checkEval(compute(5, 3), "16");
        

;__ce.end(undefined);
