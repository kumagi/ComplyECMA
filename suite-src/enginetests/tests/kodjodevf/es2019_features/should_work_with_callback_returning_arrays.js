/*---
description: js_interpreter es2019_features::should_work_with_callback_returning_arrays
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = ['hello', 'world'];
          const result = arr.flatMap(str => str.split(''));
          checkEval(JSON.stringify(result), "[\"h\",\"e\",\"l\",\"l\",\"o\",\"w\",\"o\",\"r\",\"l\",\"d\"]");
        

;__ce.end(undefined);
