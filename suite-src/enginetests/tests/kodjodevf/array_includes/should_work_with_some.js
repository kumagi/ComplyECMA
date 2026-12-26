/*---
description: js_interpreter array_includes::should_work_with_some
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const targets = ["apple", "banana"];
          const items = ["cherry", "date", "apple"];
          checkEval(items.some(item => targets.includes(item)), "true");
        

;__ce.end(undefined);
