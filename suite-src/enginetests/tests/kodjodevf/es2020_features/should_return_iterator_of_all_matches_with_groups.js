/*---
description: js_interpreter es2020_features::should_return_iterator_of_all_matches_with_groups
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const str = 'test1 test2 test3';
          const regex = /test(\d)/g;
          const matches = [...str.matchAll(regex)];
          checkEval(matches.map(m => m[0]).join(','), "test1,test2,test3");
        

;__ce.end(undefined);
