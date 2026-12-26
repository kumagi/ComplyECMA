/*---
description: js_interpreter flatmap_comprehensive::should_flatten_only_one_level
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [1, 2, 3];
        const nested = arr.flatMap(x => [[x]]);
        checkEval(JSON.stringify(nested), "[[1],[2],[3]]");
      

;__ce.end(undefined);
