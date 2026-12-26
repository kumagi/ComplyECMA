/*---
description: js_interpreter array_includes::should_work_with_every
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const allowed = ["a", "b", "c"];
          const items = ["a", "b"];
          checkEval(items.every(item => allowed.includes(item)), "true");
        

;__ce.end(undefined);
