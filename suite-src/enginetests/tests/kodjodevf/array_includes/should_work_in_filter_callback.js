/*---
description: js_interpreter array_includes::should_work_in_filter_callback
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const allowed = ["apple", "banana"];
          const items = ["apple", "cherry", "banana", "date"];
          const filtered = items.filter(item => allowed.includes(item));
          checkEval(filtered.length, "2");
        

;__ce.end(undefined);
