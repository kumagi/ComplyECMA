/*---
description: js_interpreter es2018_features::should_work_with_case_insensitive_flag
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const regex = /A.B/is;
          checkEval(regex.test('a\nb'), "true");
        

;__ce.end(undefined);
