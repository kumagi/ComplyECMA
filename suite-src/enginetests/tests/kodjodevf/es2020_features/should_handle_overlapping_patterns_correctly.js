/*---
description: js_interpreter es2020_features::should_handle_overlapping_patterns_correctly
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const str = 'aaaa';
          const regex = /aa/g;
          const matches = [...str.matchAll(regex)];
          checkEval(matches.length, "2");
        

;__ce.end(undefined);
