/*---
description: js_interpreter es2020_features::should_include_captured_groups_in_match_array
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const str = 'test1 test2';
          const regex = /test(\d)/g;
          const matches = [...str.matchAll(regex)];
          checkEval(matches[0][1], "1"); // First captured group of first match
        

;__ce.end(undefined);
