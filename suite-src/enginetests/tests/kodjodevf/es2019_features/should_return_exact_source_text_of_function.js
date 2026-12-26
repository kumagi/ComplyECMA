/*---
description: js_interpreter es2019_features::should_return_exact_source_text_of_function
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function myFunc(  a,  b  ) {
          return a + b;
        }
        const str = myFunc.toString();
        checkEval(str.includes('myFunc') && str.includes('a + b'), "true");
      

;__ce.end(undefined);
