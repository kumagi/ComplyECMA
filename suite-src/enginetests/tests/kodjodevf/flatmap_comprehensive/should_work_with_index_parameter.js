/*---
description: js_interpreter flatmap_comprehensive::should_work_with_index_parameter
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = ['a', 'b', 'c'];
        const result = arr.flatMap((item, idx) => [item, idx]);
        checkEval(JSON.stringify(result), "[\"a\",0,\"b\",1,\"c\",2]");
      

;__ce.end(undefined);
