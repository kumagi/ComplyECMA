/*---
description: js_interpreter flatmap_comprehensive::should_work_with_strings
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const words = ['hello', 'world'];
        const result = words.flatMap(word => word.split(''));
        checkEval(JSON.stringify(result), "[\"h\",\"e\",\"l\",\"l\",\"o\",\"w\",\"o\",\"r\",\"l\",\"d\"]");
      

;__ce.end(undefined);
