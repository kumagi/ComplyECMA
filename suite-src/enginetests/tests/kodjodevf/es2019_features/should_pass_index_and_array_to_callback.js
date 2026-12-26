/*---
description: js_interpreter es2019_features::should_pass_index_and_array_to_callback
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = ['a', 'b', 'c'];
          const result = arr.flatMap((item, index, array) => [item + index]);
          checkEval(JSON.stringify(result), "[\"a0\",\"b1\",\"c2\"]");
        

;__ce.end(undefined);
