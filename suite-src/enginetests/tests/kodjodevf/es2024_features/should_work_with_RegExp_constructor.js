/*---
description: js_interpreter es2024_features::should_work_with_RegExp_constructor
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const re = new RegExp('test', 'v');
        checkEval(re.unicodeSets, "true");
      

;__ce.end(undefined);
