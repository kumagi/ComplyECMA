/*---
description: js_interpreter es2020_features::should_work_with_named_capture_groups
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const str = 'test1 test2';
          const regex = /test(?<num>\d)/g;
          const matches = [...str.matchAll(regex)];
          checkEval(matches[0].groups.num, "1");
        

;__ce.end(undefined);
