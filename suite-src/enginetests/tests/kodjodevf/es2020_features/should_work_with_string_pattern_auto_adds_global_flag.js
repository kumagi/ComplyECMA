/*---
description: js_interpreter es2020_features::should_work_with_string_pattern_auto_adds_global_flag
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const str = 'test1 test2 test3';
          const matches = [...str.matchAll('test')];
          checkEval(matches.length, "3");
        

;__ce.end(undefined);
