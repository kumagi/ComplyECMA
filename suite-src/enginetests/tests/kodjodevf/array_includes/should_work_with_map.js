/*---
description: js_interpreter array_includes::should_work_with_map
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const blacklist = ["bad1", "bad2"];
          const items = ["good1", "bad1", "good2"];
          const results = items.map(item => !blacklist.includes(item));
          checkEval(results[0] && !results[1] && results[2], "true");
        

;__ce.end(undefined);
