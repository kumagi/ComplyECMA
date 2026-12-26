/*---
description: js_interpreter string_replace_es2018::should_call_function_multiple_times_with_global_flag
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const regex = /\d+/g;
        let count = 0;
        const result = '10 + 20 = 30'.replace(regex, function(match) {
          count++;
          return '[' + match + ']';
        });
        checkEval(result + ' count=' + count, "[10] + [20] = [30] count=3");
      

;__ce.end(undefined);
