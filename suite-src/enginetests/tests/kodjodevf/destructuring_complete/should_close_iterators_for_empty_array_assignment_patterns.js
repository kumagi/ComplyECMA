/*---
description: js_interpreter destructuring_complete::should_close_iterators_for_empty_array_assignment_patterns
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        let closed = 0;
        const iterable = {
          [Symbol.iterator]() {
            return {
              next() {
                return { value: 1, done: false };
              },
              return() {
                closed += 1;
                return {};
              }
            };
          }
        };

        [] = iterable;
        checkEval(closed, "1");
      

;__ce.end(undefined);
