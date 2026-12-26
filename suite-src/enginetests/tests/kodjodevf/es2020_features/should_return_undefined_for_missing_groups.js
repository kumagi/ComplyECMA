/*---
description: js_interpreter es2020_features::should_return_undefined_for_missing_groups
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const str = 'test1';
          const regex = /test(\d)?(\d)?/g;
          const matches = [...str.matchAll(regex)];
          checkEval(matches[0][2] === undefined, "true");
        

;__ce.end(undefined);
