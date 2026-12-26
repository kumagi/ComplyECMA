/*---
description: js_interpreter es2019_features::should_use_flatMap_with_trimStart
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = ['  hello', '  world'];
        const result = arr.flatMap(s => [s.trimStart()]);
        checkEval(JSON.stringify(result), "[\"hello\",\"world\"]");
      

;__ce.end(undefined);
