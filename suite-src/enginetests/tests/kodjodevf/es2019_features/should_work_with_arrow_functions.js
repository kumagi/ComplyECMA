/*---
description: js_interpreter es2019_features::should_work_with_arrow_functions
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arrow = (x) => x * 2;
        const str = arrow.toString();
        checkEval(str.includes('=>') && str.includes('x * 2'), "true");
      

;__ce.end(undefined);
