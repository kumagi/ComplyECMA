/*---
description: js_interpreter trailing_commas::should_work_in_array_methods_with_callbacks
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const numbers = [1, 2, 3, 4, 5];
          const doubled = numbers.map(function(x,) {
            return x * 2;
          },);
          checkEval(doubled[2], "6");
        

;__ce.end(undefined);
