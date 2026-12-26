/*---
description: js_interpreter flatmap_comprehensive::should_handle_filtering
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const numbers = [1, 2, 3, 4, 5, 6];
        const evens = numbers.flatMap(n => n % 2 === 0 ? [n] : []);
        checkEval(JSON.stringify(evens), "[2,4,6]");
      

;__ce.end(undefined);
