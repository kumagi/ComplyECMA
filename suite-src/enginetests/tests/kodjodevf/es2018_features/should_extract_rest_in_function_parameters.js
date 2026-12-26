/*---
description: js_interpreter es2018_features::should_extract_rest_in_function_parameters
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function fn({ a, b, ...rest }) {
            return rest.c + rest.d;
          }
          checkEval(fn({ a: 1, b: 2, c: 3, d: 4 }), "7");
        

;__ce.end(undefined);
