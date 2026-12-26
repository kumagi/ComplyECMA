/*---
description: js_interpreter es2020_features::should_work_with_complex_patterns
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const str = 'email@example.com test@test.org';
          const regex = /(\w+)@([^\s]+)/g;
          const matches = [...str.matchAll(regex)];
          checkEval(matches.map(m => m[1]).join(','), "email,test");
        

;__ce.end(undefined);
