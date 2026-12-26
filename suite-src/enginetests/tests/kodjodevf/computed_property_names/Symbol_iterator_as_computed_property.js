/*---
description: js_interpreter computed_property_names::Symbol_iterator_as_computed_property
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const iterable = {
            [Symbol.iterator]: function() {
              let i = 0;
              return {
                next: function() {
                  if (i < 3) {
                    return { value: i++, done: false };
                  }
                  return { done: true };
                }
              };
            }
          };
;
checkEval(typeof iterable[Symbol.iterator], "function");

;__ce.end(undefined);
